# Personal Finance Dashboard

A responsive personal finance dashboard built with React, Vite, Tailwind CSS, and AI-powered finance helpers. This project includes complete client-side views, a modern UI, and support for local development with environment configuration.

## Features

- Dashboard views for analytics, budget, income, expenses, investments, savings, net worth, calendar, reports, and notifications
- Built with React 19, Vite, and Tailwind CSS for fast development and responsive UI
- Includes an Express backend dependency and support for `.env.local` configuration
- Ready for GitHub with a clean project structure and starter scripts

## Tech stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Express
- Node.js

## Quick start

1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env.local`
3. Set the `GEMINI_API_KEY` in `.env.local` if your app uses Gemini or AI features
4. Start development server:
   `npm run dev`
5. Open the local URL shown in the terminal (usually `http://localhost:3000`)

## Available scripts

- `npm run dev` - Start the Vite development server
- `npm run build` - Create a production build
- `npm run preview` - Preview the production build locally
- `npm run lint` - Type-check the project without emitting output
- `npm run clean` - Remove build artifacts from `dist` and `server.js`

## Notes

- `node_modules` and build output are excluded via `.gitignore`
- Update `.env.local` with valid credentials before using AI or backend features
- This project is ready to push to GitHub once the remote repository is created
