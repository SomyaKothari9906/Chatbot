# SE ChatBot Pro — Execution Strategy

> **Based on:** PRD v1.0  
> **Team Split:** 2 developers working in parallel  
> **Estimated Timeline:** 5–7 days (working full-time)

---

## Team Roles

| Developer | Responsibility |
|---|---|
| **Samarth** (Dev A) | Frontend — React, UI/UX, Styling, Animations, All Pages & Components |
| **Teammate** (Dev B) | Backend — Node.js/Express API, Featherless AI Integration, Deployment, DevOps |

---

## Phase 0: Project Setup (Day 1 — First 2 Hours) — BOTH

Both devs do this together to align on structure.

### Samarth (Dev A)
- [ ] Initialize React project with Vite: `npm create vite@latest frontend -- --template react`
- [ ] Install frontend dependencies: `react-router-dom`, `framer-motion`, `tailwindcss`, `axios`, `react-markdown`, `react-syntax-highlighter`
- [ ] Setup Tailwind CSS with the design system colors/fonts from PRD Section 5
- [ ] Create folder structure under `frontend/src/` — `components/`, `pages/`, `hooks/`, `utils/`
- [ ] Add Google Fonts (Inter, Plus Jakarta Sans) to `index.html`
- [ ] Setup React Router with two routes: `/` (Landing) and `/chat` (Chatbot)

### Teammate (Dev B)
- [ ] Initialize backend: `mkdir backend && cd backend && npm init -y`
- [ ] Install backend dependencies: `express`, `cors`, `dotenv`, `axios`
- [ ] Create folder structure: `routes/`, `controllers/`, `middleware/`
- [ ] Create `server.js` with Express boilerplate + CORS config
- [ ] Create `.env` file with `FEATHERLESS_API_KEY` and `PORT`
- [ ] Create `.gitignore` for both frontend and backend
- [ ] Initialize Git repo, push to GitHub, create `main` and `dev` branches
- [ ] Share repo access with Samarth

---

## Phase 1: Core Development (Day 1–3)

### 🎨 Samarth (Dev A) — Frontend Core

#### Task 1.1: Design System & Global Styles
- [ ] Configure `tailwind.config.js` with all PRD colors, fonts, spacing
- [ ] Create global CSS with glassmorphism utility classes
- [ ] Setup CSS variables for the color system (Section 5.2)
- [ ] Create reusable glass card component
- [ ] Create reusable glow button component

#### Task 1.2: Landing Page — `LandingPage.jsx`
- [ ] **Navbar** — Transparent, sticky, blur backdrop, nav items: Home | Features | About | Start Chatting (CTA)
- [ ] **Hero Section** — Center-aligned heading, subheading, two CTA buttons (Start Chatting → `/chat`, Explore Features → scroll)
- [ ] **Background System** — Animated gradient mesh (deep blue + purple + cyan), floating particles, subtle light beams
- [ ] **Holographic AI Robot** — CSS/SVG 3D robot with:
  - Floating animation (slow up-down)
  - Glow effect (blue + purple)
  - Pulse rings expanding from body
  - Breathing motion (subtle scale)
  - Hover reaction (glow intensifies)
  - Glowing circular platform beneath robot
- [ ] **Feature Cards** — 6 glassmorphism cards floating around robot: Voice Input, Image Upload, Source Verification, Confidence Score, Quiz Mode, Chat History
- [ ] **CTA Section** — "Try the Chatbot Now" with Start Chatting button, glassmorphism card with glow border
- [ ] **Page Animations** — Framer Motion: fade-in on scroll, hover lift on cards, smooth scroll between sections

#### Task 1.3: Chatbot Page Layout — `ChatbotPage.jsx`
- [ ] Three-column layout: Left Sidebar (280px) | Center Chat (flex-grow) | Right Panel (300px)
- [ ] Page transition animation from Landing → Chat

#### Task 1.4: Left Sidebar — `Sidebar.jsx`
- [ ] Logo + App Name at top
- [ ] `+ New Chat` button with glow effect
- [ ] Chat History list (scrollable, each item shows title)
- [ ] Rename chat on click (inline edit)
- [ ] Delete chat button per item
- [ ] Quiz Mode button
- [ ] Settings / Dark-Light theme toggle
- [ ] Glassmorphism styling with glow borders

#### Task 1.5: Center Chat Area — `ChatArea.jsx` + `MessageBubble.jsx` + `InputArea.jsx`
- [ ] **Chat Header** — Title "SE ChatBot Pro", animated green dot + "Online" text
- [ ] **Message Bubbles:**
  - User: Right-aligned, gradient bubble (Blue → Purple), rounded
  - AI: Left-aligned, glass card, blur bg, subtle glow
  - Markdown rendering (`react-markdown`)
  - Code blocks with syntax highlighting (`react-syntax-highlighter`)
  - Copy button on each AI message
  - Regenerate button on last AI message
- [ ] **Typing Indicator** — "AI is thinking…" with bouncing dots, pulse effect, holographic ring
- [ ] **Suggested Questions** — Show 6 chips when chat is empty (from PRD Section 7.3), clickable to auto-send
- [ ] **Input Area** — Floating glass panel at bottom:
  - Multi-line textarea
  - Enter to send, Shift+Enter for newline
  - Microphone button (voice input)
  - Image upload button (paperclip icon)
  - Send button with glow animation

#### Task 1.6: Voice Input — `VoiceInput.jsx` + `useVoice.js`
- [ ] Web Speech API integration
- [ ] Microphone button with futuristic design
- [ ] Recording state: glow expands, pulse animation, waveform visualization, recording indicator
- [ ] Auto-fill recognized text into input area

#### Task 1.7: Right Panel — `RightPanel.jsx`
- [ ] Source Verification display: Source title, URL, domain
- [ ] Reliability Score badge with color coding (9-10 green, 7-8 blue, 5-6 yellow, <5 red)
- [ ] Confidence Score — Animated progress ring with percentage
- [ ] Verify Answer button — On click shows verification summary (sources checked, confidence, reliability, consensus)
- [ ] Glassmorphism styling

#### Task 1.8: Quiz Mode — `QuizMode.jsx`
- [ ] Full-page quiz experience (replaces chat area or separate view)
- [ ] Quiz type selector: MCQ, True/False, Short Answer
- [ ] Modern card layout per question
- [ ] Progress tracker (Question X of Y)
- [ ] Score tracking
- [ ] Completion screen: Animated trophy, score display, performance rating, confetti animation

---

### ⚙️ Teammate (Dev B) — Backend Core

#### Task 1.1: Express Server Setup
- [ ] Configure Express with JSON parsing, CORS (allow frontend origin)
- [ ] Setup error handling middleware
- [ ] Setup request logging middleware
- [ ] Add rate limiting middleware (basic)
- [ ] Health check endpoint: `GET /api/health`

#### Task 1.2: Chat API — Featherless AI Integration
- [ ] `POST /api/chat` route
- [ ] Accepts `{ messages: [{role, content}] }` from frontend
- [ ] Prepend system prompt (PRD Section 11) to messages array
- [ ] Call Featherless AI API: `https://api.featherless.ai/v1/chat/completions`
- [ ] Use `Authorization: Bearer ${FEATHERLESS_API_KEY}` header
- [ ] Return AI response to frontend
- [ ] Handle API errors gracefully (timeout, rate limit, invalid key)
- [ ] Test with Postman/curl to verify working

#### Task 1.3: Source Verification API (Optional Feature)
- [ ] `POST /api/verify` route
- [ ] Generate mock/AI-generated source verification data:
  - Source titles and URLs relevant to the topic
  - Reliability score (1-10)
  - Confidence score (percentage)
  - Consensus strength
- [ ] Can use a second AI call with a different prompt to generate verification data
- [ ] Return structured JSON to frontend

#### Task 1.4: Quiz API
- [ ] `POST /api/quiz/generate` route
- [ ] Accepts `{ topic, type: "mcq" | "truefalse" | "short", count }` 
- [ ] Use Featherless AI to generate quiz questions on SE topics
- [ ] Return structured quiz data: `{ questions: [{ question, options?, answer, explanation }] }`
- [ ] `POST /api/quiz/evaluate` (optional) — evaluate short answers using AI

#### Task 1.5: Image Processing API (Optional Feature)
- [ ] `POST /api/chat/image` route
- [ ] Accept multipart form data (image + text prompt)
- [ ] If Featherless AI supports vision: send image + prompt
- [ ] If not: use OCR or describe the limitation gracefully
- [ ] Return response

---

## Phase 2: Integration (Day 3–4)

### Samarth (Dev A) — Frontend Integration
- [ ] Create `utils/api.js` — Axios instance with base URL pointing to backend
- [ ] Create `hooks/useChat.js` — manages conversation state, sends messages via API, handles loading/error states
- [ ] Create `hooks/useChatHistory.js` — manages multiple chats in localStorage (create, rename, delete, switch)
- [ ] Wire up ChatArea to use `useChat` hook
- [ ] Wire up Sidebar to use `useChatHistory` hook
- [ ] Wire up RightPanel to display verification data from API response
- [ ] Wire up QuizMode to call quiz generation API
- [ ] Wire up VoiceInput to fill input area
- [ ] Implement Dark/Light mode toggle with CSS variables or Tailwind dark mode
- [ ] Handle loading states with typing indicator
- [ ] Handle error states with user-friendly error messages

### Teammate (Dev B) — Backend Refinement
- [ ] Test all API routes end-to-end with frontend
- [ ] Fix CORS issues if any
- [ ] Add input validation on all routes
- [ ] Add request size limits
- [ ] Optimize API response times
- [ ] Add conversation context handling (ensure full history is passed correctly)

---

## Phase 3: Responsive Design & Polish (Day 4–5)

### Samarth (Dev A)
- [ ] **Mobile Responsive:**
  - Left Sidebar → Slide-in drawer with hamburger toggle
  - Right Panel → Bottom sheet (swipe up)
  - Chat Area → Full width
  - Input Area → Sticky bottom
- [ ] **Tablet Responsive:** Adjust column widths, collapsible sidebar
- [ ] **Desktop / Ultra-wide:** Ensure proper max-widths, centered layout
- [ ] Polish all animations — smooth transitions, no janky movements
- [ ] Micro-interactions: button hover effects, card hover lifts, input focus glow
- [ ] Page transition animation (Landing ↔ Chat)
- [ ] Cross-browser testing (Chrome, Firefox, Safari)
- [ ] Performance optimization — lazy load components, optimize re-renders

### Teammate (Dev B)
- [ ] Prepare Vercel deployment configuration
- [ ] Create `vercel.json` for backend serverless functions OR setup Express on Vercel
- [ ] Setup environment variables on Vercel dashboard
- [ ] Test deployment pipeline (push to GitHub → auto-deploy on Vercel)

---

## Phase 4: Deployment & Final Testing (Day 5–6)

### Teammate (Dev B)
- [ ] Deploy backend to Vercel (serverless functions)
- [ ] Deploy frontend to Vercel (static build)
- [ ] Configure custom domain (if any)
- [ ] Verify environment variables are set correctly on Vercel
- [ ] Test deployed app end-to-end
- [ ] Setup HTTPS and security headers
- [ ] Verify API key is NOT exposed in frontend bundle
- [ ] Monitor for errors post-deployment

### Samarth (Dev A)
- [ ] Final UI review on deployed version
- [ ] Fix any responsive issues on real devices
- [ ] Screenshot/record demo video for presentation
- [ ] Final animation polish

---

## Phase 5: Demo Prep (Day 6–7)

### Both
- [ ] Full end-to-end walkthrough of the app
- [ ] Prepare talking points for demo
- [ ] Test edge cases: empty input, very long messages, network errors
- [ ] Ensure Quiz Mode works live
- [ ] Ensure Voice Input works in demo browser
- [ ] Have backup plan if API is down during demo

---

## Integration Contract (API Interface)

Both developers must agree on these API contracts before starting:

### `POST /api/chat`
```json
// Request
{
  "messages": [
    { "role": "user", "content": "What is SDLC?" },
    { "role": "assistant", "content": "SDLC stands for..." },
    { "role": "user", "content": "Tell me more" }
  ]
}

// Response
{
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": "SDLC (Software Development Life Cycle) is..."
      }
    }
  ]
}
```

### `POST /api/verify`
```json
// Request
{
  "query": "What is SDLC?",
  "response": "SDLC stands for..."
}

// Response
{
  "sources": [
    { "title": "IBM SDLC Guide", "url": "https://...", "domain": "ibm.com", "reliability": 9 }
  ],
  "confidence": 94,
  "consensus": "Strong"
}
```

### `POST /api/quiz/generate`
```json
// Request
{
  "topic": "SDLC",
  "type": "mcq",
  "count": 5
}

// Response
{
  "questions": [
    {
      "question": "Which phase comes first in SDLC?",
      "options": ["Design", "Planning", "Testing", "Deployment"],
      "answer": "Planning",
      "explanation": "Planning is the first phase..."
    }
  ]
}
```

### `GET /api/health`
```json
// Response
{ "status": "ok", "timestamp": "2026-06-15T12:00:00Z" }
```

---

## Parallel Work Timeline

```
Day 1:  [Setup] Both setup projects → [Dev A] Design system + Landing Page | [Dev B] Express + Chat API
Day 2:  [Dev A] Chatbot Page layout + components | [Dev B] Quiz API + Verify API  
Day 3:  [Dev A] Voice, Quiz UI, Right Panel | [Dev B] Image API + testing all routes
Day 4:  [INTEGRATION] Both connect frontend ↔ backend, fix issues together
Day 5:  [Dev A] Responsive + Polish | [Dev B] Vercel deployment setup
Day 6:  [DEPLOY] Deploy + test live | Fix bugs
Day 7:  [DEMO PREP] Final testing + demo preparation
```

---

## Communication Rules

1. **Daily sync** — 15 min call at start of day to unblock issues
2. **API contract first** — Agree on request/response format before coding (see Integration Contract above)
3. **Git branching** — Each dev works on own branch (`feat/frontend`, `feat/backend`), merge to `dev`, then `main`
4. **Dev B provides backend URL early** — So Dev A can test against real API from Day 2 onwards
5. **Use mock data initially** — Dev A should mock API responses until backend is ready

---

## Key Dependencies

| Dev A Blocked On | Dev B Must Provide |
|---|---|
| Chat working | `/api/chat` endpoint live |
| Quiz working | `/api/quiz/generate` endpoint live |
| Right Panel data | `/api/verify` endpoint live |
| Deployed URL for testing | Vercel deployment |

| Dev B Blocked On | Dev A Must Provide |
|---|---|
| CORS origin URL | Frontend dev server URL |
| Final build for deployment | `npm run build` output |

---

*End of Execution Strategy — SE ChatBot Pro v1.0*
