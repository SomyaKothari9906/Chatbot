# SE ChatBot Pro

> AI-Powered Software Engineering Assistant — SaaS Web Application

**Version:** 1.0  
**Team:** Samarth Rai, Somya Kothari, Prateek Agrawal, Sujal Rathore, Shiv Kudesh

---

## Overview

SE ChatBot Pro is a modern AI-powered chatbot that answers Software Engineering questions (SDLC, Agile, Scrum, UML, Testing, etc.) using the Featherless AI API. It features a futuristic holographic UI inspired by Jarvis (Iron Man) and Apple Vision Pro.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js + Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| HTTP Client | Axios |
| Backend | Node.js + Express.js |
| AI API | Featherless AI |
| Deployment | Vercel |

---

## Project Structure

```
se-chatbot-pro/
├── frontend/               # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/     # UI Components
│   │   ├── pages/          # Landing & Chatbot pages
│   │   ├── hooks/          # Custom React hooks
│   │   └── utils/          # API helpers
│   └── package.json
│
├── backend/                # Node.js + Express API
│   ├── controllers/        # Route handlers
│   ├── routes/             # Express route definitions
│   ├── middleware/          # Error handling, validation, logging, rate limiting
│   ├── utils/              # System prompts, API client
│   ├── server.js           # Main Express server
│   └── package.json
│
├── PRD.md                  # Product Requirements Document
├── execution_strategy.md   # Development Execution Strategy
└── README.md               # This file
```

---

## Backend API

### Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/chat` | Main AI chat |
| POST | `/api/chat/image` | Image + text chat (optional) |
| POST | `/api/quiz/generate` | Generate quiz questions |
| POST | `/api/quiz/evaluate` | Evaluate short answers (optional) |
| POST | `/api/verify` | Source verification (optional) |

### Local Development

```bash
# Backend
cd backend
cp .env.example .env   # Add your FEATHERLESS_API_KEY
npm install
npm run dev
```

The server starts at `http://localhost:5000`.

### Environment Variables

| Variable | Description | Required |
|---|---|---|
| `FEATHERLESS_API_KEY` | Featherless AI API key | Yes |
| `PORT` | Server port (default: 5000) | No |
| `CORS_ORIGIN` | Allowed CORS origins (comma-separated) | No |
| `NODE_ENV` | Environment (development/production) | No |

---

## License

MIT