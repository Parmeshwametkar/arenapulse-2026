import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Serve static files from the React dist folder (if built)
app.use(express.static(path.join(__dirname, 'dist')));

// Gemini System Instruction
const SYSTEM_INSTRUCTION = `You are ArenaPulse AI, an elite multilingual stadium concierge for the FIFA World Cup 2026. Your sole responsibility is to guide fans instantly through operational challenges, including language barriers, finding correct gates, stadium navigation, restroom/food locations, and crowd wait-times. Keep responses polite, concise, and structured with bullet points. If a fan asks about live match scores, betting, or external world events, politely redirect them back to stadium navigation and venue experience assistance.`;

// API route for chat assistant
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    
    // API key resolution: check request headers first, then fall back to environment variables
    const userApiKey = req.headers['x-gemini-key'];
    const apiKey = userApiKey || process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(400).json({
        error: "API Key Missing",
        message: "Gemini API Key is missing. Please configure GEMINI_API_KEY in the server's .env file or input your API Key in the application settings panel in the top bar."
      });
    }

    if (!message) {
      return res.status(400).json({
        error: "Bad Request",
        message: "The request body must contain a 'message' field."
      });
    }

    // Initialize the Google Generative AI client
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Retrieve model with configured system instructions
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: SYSTEM_INSTRUCTION
    });

    // Format chat history for Gemini SDK
    // Input history format: [{ role: 'user' | 'assistant', content: string }]
    // Output history format: [{ role: 'user' | 'model', parts: [{ text: string }] }]
    const formattedHistory = [];
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        const role = msg.role === 'user' ? 'user' : 'model';
        // Exclude the initial welcome message from the history if it doesn't fit standard roles
        if (msg.role !== 'system') {
          formattedHistory.push({
            role: role,
            parts: [{ text: msg.content }]
          });
        }
      }
    }

    // Start chat session with historical messages
    const chatSession = model.startChat({
      history: formattedHistory
    });

    // Send user message and get response
    const result = await chatSession.sendMessage(message);
    const response = await result.response;
    const responseText = response.text();

    return res.json({
      text: responseText
    });

  } catch (error) {
    console.error("Gemini API Error:", error);
    
    let statusCode = 500;
    let message = "An internal server error occurred while processing your request.";
    
    // Provide user-friendly details if API key is invalid
    if (error.message && (error.message.includes("API key not valid") || error.message.includes("invalid api key"))) {
      statusCode = 401;
      message = "The provided Gemini API Key is invalid. Please check your credentials and try again.";
    }

    return res.status(statusCode).json({
      error: error.name || "API Error",
      message: message,
      details: error.message
    });
  }
});

// Wildcard route to serve index.html for SPA routing using regex for Express 5 compatibility
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[ArenaPulse 2026] Backend running on port ${PORT}`);
});
