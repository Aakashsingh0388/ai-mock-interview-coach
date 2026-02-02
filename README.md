# 🎙️ AI Mock Interview Coach

AI Mock Interview Coach is a voice-enabled mock interview platform designed to simulate real technical interviews and deliver honest, structured, and actionable feedback. This project prioritizes interview realism, cost efficiency, and evaluation accuracy—eliminating unnecessary chatbot gimmicks.

Live Demo: https://ai-mock-interview-coach1.vercel.app/
## 🎯 The Problem

Most mock interview platforms suffer from significant drawbacks: they ask random or shallow questions, overuse AI where it adds minimal value, and provide vague, motivational feedback that doesn't help candidates improve. AI Mock Interview Coach solves these problems through a fundamentally different approach.

Instead of generic responses, this system uses role-specific, predefined questions that align with actual technical interviews. AI is called only once—at the end—for comprehensive, context-aware evaluation. The result is clear feedback on strengths and weaknesses with specific, actionable improvement steps. The voice-based interaction creates a realistic interview experience.

## ✨ Key Features

**🎤 Voice-Based Interview**  
Speech-to-Text input with optional interviewer voice output and live voice state indicators.

**🧠 Single AI Evaluation Call**  
Context-aware feedback generated after all answers are collected, ensuring comprehensive understanding without hallucination.

**💼 Six Technical Roles Supported**  
Choose from Frontend Developer, Backend Developer, Full Stack Developer, Data Analyst, Machine Learning Engineer, or UI/UX Designer.

**📋 15 Curated Questions per Role**  
Each role features role-specific questions covering technical concepts, real-world scenarios, and professional communication.

**📊 Comprehensive Evaluation Dashboard**  
Receive detailed feedback including overall score (0–100), identified strengths, weaknesses, actionable improvements, and a role readiness verdict.

**⚡ Fast & Lightweight**  
No login required, no database dependencies, and no session storage—just a clean, efficient experience.




## 🧩 Interview Flow

The user experience flows through a carefully designed series of stages:

1. **Landing Screen** — Introduce the platform and its benefits
2. **Name Entry** — Personalize the interview experience
3. **Greeting Phase** — Warm-up conversation to build comfort
4. **Role Selection** — Choose the target interview position
5. **Interview Questions** — Answer 15 role-specific questions via voice or text
6. **AI Evaluation** — Receive instant AI-generated feedback
7. **Results Dashboard** — Review detailed performance analysis




## 🛠️ Tech Stack

**Frontend Technologies**
- Next.js with App Router for modern React development
- React 19 for component architecture
- TypeScript for type safety
- Tailwind CSS for utility-first styling
- Radix UI for accessible components

**AI & Voice Integration**
- Groq API with LLaMA 3.3 70B for intelligent evaluation
- Vercel AI SDK for seamless model integration
- Web Speech API for voice input and output



## 📁 Project Structure

```
.
├── app/
│   ├── api/evaluate/route.ts
│   ├── page.tsx
│   └── layout.tsx
├── components/interview/
├── hooks/
├── lib/
│   ├── questions.ts
│   └── interview-store.ts
├── public/
├── tailwind.config.ts
└── package.json
```

The project is organized with clear separation between API routes, interview components, utility functions, and configuration files for maintainability and scalability.


## 🚀 Getting Started

### Prerequisites

Before installation, ensure you have the following:
- Node.js version 18.17 or higher
- npm or pnpm package manager
- A free Groq API key from [console.groq.com](https://console.groq.com)

### Installation Steps

**Step 1: Download the Project**

Clone the repository or download the ZIP file from GitHub. If downloading as ZIP, extract the contents and open the folder in VS Code.

**Step 2: Install Dependencies**

Navigate to the project directory and install all required packages:

```bash
npm install
```

Alternatively, if using pnpm:

```bash
pnpm install
```

**Step 3: Configure Environment Variables**

Create a `.env.local` file in the root directory and add your Groq API key:

```
GROQ_API_KEY=your_groq_api_key_here
```

You can obtain your API key by visiting [https://console.groq.com](https://console.groq.com), signing in, and generating a new API key from the dashboard.

**Step 4: Start the Development Server**

Run the application:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:3000` to access the application.


## 🎤 Voice Support

The platform includes comprehensive voice support for a realistic interview experience. Users can provide answers using speech-to-text input, with optional interviewer voice output. Live voice state indicators show when the system is listening or speaking, with best support in Chrome and Edge browsers.

## 📊 Evaluation Logic

The AI evaluation process is intentionally designed for efficiency and accuracy. After the candidate completes all 15 interview questions, a single AI call analyzes the entire interview. This evaluation assesses technical accuracy, depth of understanding, communication clarity, problem-solving approach, and overall role alignment. By using AI only once at the end, the system avoids hallucination and keeps operational costs minimal while delivering comprehensive, accurate feedback.


## 📸 Screenshots

The following images showcase the application interface (ordered as requested):

- Landing Page

  ![Landing Page](public/landingpage.png)

- Name Selection

  ![Name Selection](public/nameselection.png)

- Role Selection

  ![Role Selection](public/roleselection.png)

- Interview Page

  ![Interview Page](public/interviewpage.png)

- Evaluation Dashboard — 1

  ![Dashboard 1](public/dashboard1.png)

- Evaluation Dashboard — 2

  ![Dashboard 2](public/dashboard2.png)




## 🔌 API Endpoint

The application provides an evaluation endpoint for processing completed interviews:

**POST /api/evaluate**

Request payload:
```json
{
  "role": "Frontend Developer",
  "answers": [
    {
      "question": "Explain React hooks",
      "answer": "Hooks allow..."
    }
  ]
}
```

This endpoint receives all interview answers, sends them to the AI model for evaluation, and returns detailed feedback.


## 🛡️ Error Handling & Security

**Error Handling**

The application includes robust error handling mechanisms to ensure a stable user experience. If the AI evaluation fails, a fallback response is provided. The system protects against network failures through timeout safety measures and prevents UI crashes through comprehensive error boundaries.

**Privacy & Security**

The platform prioritizes user privacy with a privacy-first design. No authentication system is required, no persistent data is stored, and no cookies are used. API keys remain server-side only and are never exposed to the client, ensuring sensitive credentials are always protected.



## 📈 Future Enhancements

The project roadmap includes several planned features: interview history and progress tracking across multiple sessions, difficulty level selection for customized interview experiences, resume-based interview generation tailored to candidate background, video interview capabilities with recording and playback, recruiter mode for interviewer-side functionality, and a mobile app version built with React Native.

## 📄 License

MIT License

Copyright (c) 2026 Aakash Singh

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions and the above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.