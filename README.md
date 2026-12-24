# Plant Disease Detection Website

A web app that analyses leaf images with Google Gemini and returns the disease, symptoms and treatment steps.

## Features
- Upload a leaf image for disease detection
- View symptoms and treatment steps
- Ask questions in the plant-care chatbot
- Download reports as PDF

## Tech Stack
- React
- TypeScript
- Vite
- Gemini API (gemini-2.5-flash)

## How It Works
1. The user uploads a leaf image.
2. The app sends it to the Gemini API.
3. Gemini analyses the image.
4. The app displays the disease, symptoms and treatment.

## Run Locally
1. `git clone https://github.com/Harshitha305/Plant-Disease-detection.git`
2. `cd Plant-Disease-detection`
3. `npm install`
4. Add `GEMINI_API_KEY=your_key` to a `.env.local` file
5. `npm run dev`
