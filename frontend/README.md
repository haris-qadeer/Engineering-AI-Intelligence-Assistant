# Engineering Intelligence Assistant - Frontend

## Overview

The Engineering Intelligence Assistant frontend is a React application that provides a modern chat interface for interacting with the AI-powered backend.

It allows engineers to:

* Ask engineering questions
* Analyze Jira requirements
* Learn company architecture
* Search engineering knowledge
* Receive AI-generated responses in a chat interface

---

# Tech Stack

* React
* TypeScript
* Vite
* Ant Design
* Axios
* React Markdown

---

# Project Structure

```text
frontend/
│
├── src/
│   ├── services/
│   │   └── api.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

# Prerequisites

Install:

* Node.js 18+
* npm

Verify installation:

```bash
node -v
npm -v
```

---

# Install Dependencies

```bash
npm install
```

---

# Start Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

# Build for Production

```bash
npm run build
```

---

# Preview Production Build

```bash
npm run preview
```

---

# Backend Configuration

The frontend communicates with the FastAPI backend.

Update the backend URL in:

```text
src/services/api.ts
```

Example:

```ts
const API_URL = "http://localhost:8000";
```

---

# API Communication

The frontend sends requests to:

```text
POST /assistant/chat
```

Example request:

```json
{
  "ticket": "Explain Kubernetes."
}
```

Example response:

```json
{
  "success": true,
  "result": "Kubernetes is a container orchestration platform..."
}
```

---

# Features

* AI-powered chat interface
* Professional chat layout
* Markdown response rendering
* Auto-scroll to latest message
* Loading indicator
* Error handling
* New Chat functionality
* Responsive design
* Keyboard shortcuts (Enter to send, Shift + Enter for new line)

---

# User Workflow

```text
User

↓

Ask Question

↓

React Frontend

↓

Axios API

↓

FastAPI Backend

↓

Knowledge Base

↓

Gemini AI

↓

Response

↓

Chat Interface
```

---

# Available Commands

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

Lint project:

```bash
npm run lint
```

---

# Troubleshooting

## Backend Not Running

If the backend is unavailable, the frontend cannot retrieve responses.

Start the backend first:

```bash
uvicorn app:app --reload
```

or

```bash
python3 -m uvicorn app:app --reload
```

---

## CORS Error

Ensure CORS is enabled in the FastAPI backend.

---

## API Connection Error

Verify the backend URL in:

```text
src/services/api.ts
```

Example:

```ts
const API_URL = "http://localhost:8000";
```

---

## Dependency Issues

Delete the `node_modules` folder and reinstall:

```bash
rm -rf node_modules
npm install
```

---

# Future Improvements

* Conversation history
* Streaming AI responses
* Dark mode
* Copy response button
* Regenerate response
* Code syntax highlighting
* File upload support
* Voice input
* Authentication
* Saved conversations
* GitHub integration
* Jira integration
* Confluence integration

---

# License

Internal Proof of Concept (POC)

Developed to improve engineering productivity, onboarding, documentation discovery, and requirement analysis.
