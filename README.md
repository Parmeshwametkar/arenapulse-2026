# ArenaPulse 2026: Smart Stadium Companion

ArenaPulse 2026 is a premium, full-stack, single-page web application designed for FIFA World Cup 2026 fans. It features an athletic, high-energy dark mode aesthetic using deep blues, stadium greens, and neon accents. 

This app is powered by a React (TypeScript + Vite + Tailwind CSS) frontend and an Express backend integrated with Google Gemini 1.5 Flash.

## Features

- **Real-Time Countdown Timer**: Prominently displayed in the sticky header, ticking down to the final match.
- **Live Operations Dashboard**: Monitor stadium capacity, average gate waiting times, active gates, and queue congestion in real time.
- **Interactive Stadium Gate & Wayfinding Map**: A fully interactive SVG schematic map showing Gate A, Gate B, Food Court, Restrooms, and the Emergency Medical Zone. Clicking elements dynamically updates live stadium operational metrics.
- **Multilingual Fan Assistant AI**: A fully conversational assistant powered by Google Gemini 1.5 Flash. Guided by custom instructions, the assistant handles language translation, directions, restroom guides, and queue status, keeping responses structured and concise.
- **Quick-Action Suggestion Chips**: Easily trigger frequent inquiries like "Find Nearest Restroom", "Translate to Spanish", or "Where is Gate C?".
- **API Key UI Settings Panel**: Securely input and save your Gemini API Key directly in the frontend (stored in local storage and transmitted safely via request headers) or configure it on the backend.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Lucide Icons, Framer Motion, Marked (for markdown rendering)
- **Backend**: Node.js, Express, dotenv, cors, Google Gen AI SDK

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- A Google Gemini API Key (obtain from [Google AI Studio](https://aistudio.google.com/))

### Installation

1. Clone or navigate to the project directory.
2. Install the project dependencies:
   ```bash
   npm install
   ```

### Configuration

Create a `.env` file in the root of the project:
```env
PORT=3001
GEMINI_API_KEY=your_actual_gemini_api_key_here
```
*Note: If `GEMINI_API_KEY` is not defined in the server's `.env`, you can type it directly into the settings panel (gear icon) on the web app top bar.*

### Running the Application

To run both the backend server (port 3001) and the frontend dev server (port 5173/3000) concurrently:
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the URL outputted by Vite).

### Production Build

To compile the frontend static bundle and run the Express app in production:
```bash
npm run build
npm start
```
The server will build the React client and serve it directly from the `dist` directory on `http://localhost:3001`.
