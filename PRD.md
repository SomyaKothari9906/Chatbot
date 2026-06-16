# SE ChatBot Pro — Product Requirements Document (PRD)

> **Version:** 1.0  
> **Purpose:** Complete reference for AI agents, Copilot, and developers to build the full project from scratch.  
> **Team:** Samarth Rai, Somya Kothari, Prateek Agrawal, Sujal Rathore, Shiv Kudesh

---

## 1. PROJECT OVERVIEW

**Project Name:** SE ChatBot Pro  
**Type:** AI-Powered Software Engineering Assistant (SaaS Web App)  
**Goal:** Build and deploy a modern, production-style AI chatbot that demonstrates software engineering principles, suitable for academic presentation and evaluation.

**Core Objective:**
- Answer Software Engineering questions using Featherless AI API
- Deliver a futuristic, premium UI/UX experience inspired by Jarvis (Iron Man) and Apple Vision Pro
- Be deployed and fully functional for live demo

---

## 2. TECHNOLOGY STACK

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| HTTP Client | Axios |
| Backend | Node.js + Express.js OR Vercel Serverless Functions |
| AI API | Featherless AI API |
| Deployment | Vercel (Frontend + Backend) |
| Dev Tools | VS Code, Git, GitHub |

---

## 3. PROJECT ARCHITECTURE

```
User
  │
  ▼
React Frontend (Landing Page + Chatbot Page)
  │
  Axios HTTP Requests
  │
  ▼
Node.js + Express.js API (or Vercel Serverless)
  │
  ▼
Featherless AI API
  │
  ▼
AI Response
  │
  ▼
Frontend Chat Interface
```

---

## 4. WEBSITE STRUCTURE

The website has exactly **2 pages**:

1. **Landing Page** — Marketing/intro page
2. **Chatbot Page** — Main application interface

> SDLC, testing, architecture diagrams, and project details will be presented separately in the PowerPoint. Do NOT add extra pages for documentation.

---

## 5. DESIGN SYSTEM

### 5.1 Design Concept

**Design #7 — Holographic AI Assistant**

Inspiration: Jarvis (Iron Man), Apple Vision Pro, OpenAI, Arc Browser, Linear, Vercel.

The website must feel like a **premium AI operating system**, not a college project. The AI assistant should appear alive through holographic visuals, floating animations, glowing effects, and immersive interactions.

**User Emotion Goals:**
- "This is futuristic"
- "This is premium"
- "This is intelligent"
- "This feels like a startup product"

---

### 5.2 Color System

**Backgrounds:**

| Name | Value |
|---|---|
| Primary Background | `#020617` |
| Secondary Background | `#0F172A` |
| Gradient | `#020617` → `#1E1B4B` → `#312E81` |

**Accent Colors:**

| Name | Value |
|---|---|
| Electric Blue | `#3B82F6` |
| Neon Cyan | `#06B6D4` |
| Purple | `#8B5CF6` |
| Pink Accent | `#EC4899` |
| Success | `#22C55E` |
| Warning | `#F59E0B` |

**Text Colors:**

| Name | Value |
|---|---|
| Primary | `#FFFFFF` |
| Secondary | `#CBD5E1` |
| Muted | `#94A3B8` |

---

### 5.3 Typography

| Property | Value |
|---|---|
| Primary Font | Inter |
| Fallback | Plus Jakarta Sans, System Sans |
| Heading Weight | 700–800 |
| Heading Letter Spacing | Tight |
| Heading Color | White |
| Body Weight | 400–500 |
| Body Color | Light Gray (`#CBD5E1`) |

---

### 5.4 Glassmorphism System

Apply to ALL major UI components (cards, sidebar, panels, input, buttons):

```css
background: rgba(255, 255, 255, 0.08);
backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 20px; /* or higher */
box-shadow: soft ambient shadow;
```

---

### 5.5 Animation Guidelines

Use **Framer Motion** for all animations.

| Animation | Usage |
|---|---|
| Floating Motion | AI robot, feature cards |
| Glow Pulse | Robot, platform, microphone, borders |
| Hover Lift | Cards, buttons |
| Fade In | Page elements on load |
| Scale In | Modals, quiz cards |
| Page Transitions | Between Landing and Chat page |
| Particle Motion | Background floating particles |
| Breathing Animation | AI robot idle state |
| Smooth Scrolling | Landing page sections |

---

## 6. LANDING PAGE

### 6.1 Layout

Full viewport hero. Clean. No clutter. Strong visual focus on the AI assistant.

---

### 6.2 Navbar

- Transparent background
- Blur backdrop
- Sticky on scroll
- Items: Logo | Home | Features | About | **Start Chatting** (CTA button)

---

### 6.3 Hero Section

- Center aligned
- **Main Heading:** `Meet Your AI Software Engineering Assistant`
- **Subheading:** `Ask questions, verify information, learn concepts, and interact with an intelligent AI companion.`
- **CTA Buttons:**
  - Primary: `Start Chatting` (navigates to Chatbot Page)
  - Secondary: `Explore Features` (scrolls to Features section)

---

### 6.4 Holographic AI Robot (Centerpiece)

The most important visual element of the landing page.

**Requirements:**
- 3D AI Robot (CSS/SVG or Three.js)
- Floating Animation (slow up-down)
- Soft Glow (blue + purple ambient)
- Pulse Effect (rings expanding from body)
- Animated Rings (orbiting around robot)
- Breathing Motion (subtle scale in-out)
- Idle Motion (slight rotation/sway)
- Hover Reactions (glow intensifies, speed increases)

**Holographic Platform:**
- Robot stands on a glowing circular platform
- Platform emits: Blue glow, Purple glow, Animated particles rising upward

---

### 6.5 Background System

- **Animated Gradient Mesh:** Deep Blue + Purple + Cyan, very subtle continuous movement
- **Floating Particles:** Tiny glowing dots, low opacity, continuous slow drift
- **Light Beams:** Soft moving light streaks, no aggressive effects

---

### 6.6 Floating Feature Cards

Positioned around the AI robot. Slowly float independently.

Style: Glassmorphism cards.

Cards to display:
1. Voice Input
2. Image Upload
3. Source Verification
4. Confidence Score
5. Quiz Mode
6. Chat History

---

### 6.7 Call to Action Section

- Text: `Try the Chatbot Now`
- Button: `Start Chatting`
- Style: Glassmorphism card with glow border

---

## 7. CHATBOT PAGE

### 7.1 Layout

**Three-column layout:**

```
┌──────────────┬─────────────────────────────┬──────────────────┐
│  Left Sidebar │     Center Chat Area        │  Right Panel     │
│   (280px)     │      (flex-grow)            │   (300px)        │
└──────────────┴─────────────────────────────┴──────────────────┘
```

---

### 7.2 Left Sidebar

**Width:** 280px  
**Style:** Glassmorphism, rounded corners, glow borders

**Contents:**
- Logo + App Name
- `+ New Chat` button
- Chat History list (scrollable)
  - Each item: rename on click, delete button
- Quiz Mode button
- Settings / Theme toggle

---

### 7.3 Center Chat Area

**Chat Header:**
- Title: `SE ChatBot Pro`
- Online Status: Animated green dot + "Online" text

**Conversation Area:**
- Scrollable message feed
- User messages: Right-aligned, gradient bubble (Blue `#3B82F6` → Purple `#8B5CF6`), rounded corners
- AI messages: Left-aligned, glass card, blur background, subtle glow, large readable spacing
- Markdown rendering support
- Code block support with syntax highlighting

**Typing Animation (while AI generates):**
- Text: `AI is thinking…`
- Animated dots (bouncing)
- Pulse effect
- Rotating holographic ring

**Suggested Questions (shown on empty chat):**
- What is SDLC?
- Explain Agile Model
- What is Scrum?
- Explain Black Box Testing?
- Difference between Agile and Waterfall?
- Explain UML Diagrams

**Input Area (floating glass panel at bottom):**
- Multi-line text input
- `Enter` to send, `Shift+Enter` for newline
- Voice Input button (microphone icon)
- Image Upload button (paperclip/image icon)
- Send button

---

### 7.4 Right Intelligence Panel

**Width:** ~300px  
**Style:** Glassmorphism

**Displays per AI response:**

**Source Verification:**
- Source Title
- Source URL
- Source Domain

Example sources:
- Atlassian Agile Guide
- IBM Agile Methodology

**Reliability Score:**

| Score | Label |
|---|---|
| 9–10 | Highly Reliable |
| 7–8 | Reliable |
| 5–6 | Moderate Reliability |
| Below 5 | Use with Caution |

**Confidence Score:**
- Display: `94%`
- Animated progress ring or animated progress bar

**Verify Response Button:**
- Style: Glassmorphism with click animation
- On click, displays:
  - Sources Checked
  - Confidence Level
  - Reliability Summary
  - Consensus Strength

---

## 8. CORE FEATURES

### 8.1 AI Chat
- Real-time conversation with Featherless AI API
- Context-aware (maintain conversation history in state)
- Typing animation while generating
- Markdown rendering
- Code block support

### 8.2 Text Input
- Multi-line textarea
- Enter to send
- Shift+Enter for newline

### 8.3 Voice Input
- Speech-to-text via Web Speech API
- Microphone button with futuristic design
- When recording: glow expands, pulse animation, waveform animation, recording indicator
- Auto-fills recognized speech into input

### 8.4 Image Upload
- Accepted formats: PNG, JPG, JPEG, WEBP
- Drag-and-drop zone with glowing border
- Preview uploaded image before sending
- Animated upload state
- Example use: "Explain this UML diagram"

### 8.5 Suggested Questions
- Displayed when chat is empty
- Clickable chips that auto-fill and send

### 8.6 Chat History
- Create new chat
- View list of previous chats in sidebar
- Rename chat (click to edit)
- Delete chat

### 8.7 Copy Response
- One-click copy button on each AI message

### 8.8 Regenerate Response
- Button to regenerate a new answer for the last prompt

### 8.9 Dark Mode / Light Mode
- Toggle in sidebar settings
- Default: Dark mode

### 8.10 Responsive Design
- Mobile: Sidebar becomes slide-in drawer, right panel becomes bottom sheet
- Tablet, Laptop, Desktop, Ultra-wide: supported

---

## 9. ADVANCED FEATURES

### 9.1 Source Verification System
After every AI answer, display in the right panel:
- Source title
- Source URL
- Source domain

### 9.2 Reliability Score
Visual score badge per source (see scoring table in Section 7.4)

### 9.3 Confidence Score
Animated percentage ring showing AI confidence (e.g., 94%)

### 9.4 Verify Answer Button
Triggers a verification summary modal/panel:
- Sources checked count
- Confidence level
- Reliability summary
- Consensus strength

---

## 10. QUIZ MODE

Accessible from left sidebar.

**Quiz Types:**
- Multiple Choice (MCQ)
- True/False
- Short Answer

**UI:**
- Dedicated full-page experience
- Modern card layout per question
- Progress tracking (e.g., Question 3 of 10)
- Score tracking

**Completion Screen:**
- Animated Trophy icon
- Score display (e.g., `8/10 Correct`)
- Performance rating (e.g., `Excellent`)
- Confetti animation effect

---

## 11. CHATBOT PERSONALITY (SYSTEM PROMPT)

```
You are SE ChatBot Pro, an expert Software Engineering Assistant.

Your primary role is to answer questions related to:
- SDLC (Software Development Life Cycle)
- Agile Methodology
- Waterfall Model
- Scrum Framework
- UML Diagrams
- Software Testing (Black Box, White Box, Unit, Integration, etc.)
- Software Architecture
- Project Management

Provide clear, accurate, educational, and concise responses.

If the user asks a general question outside Software Engineering, answer it normally and helpfully.

Whenever possible, provide reliable sources and confidence indicators.
```

---

## 12. FEATURE PRIORITY

### Must Have (for demo):
- AI Chat (Featherless API integration)
- Voice Input
- Chat History (create, rename, delete)
- Suggested Questions
- Copy Response
- Regenerate Response
- Dark Mode
- Responsive Design
- Professional Holographic UI
- Quiz Mode

### Optional (if time permits):
- Image Upload
- Source Verification
- Reliability Score
- Confidence Score

---

## 13. MOBILE EXPERIENCE

| Element | Mobile Behavior |
|---|---|
| Left Sidebar | Slide-in drawer (hamburger toggle) |
| Right Intelligence Panel | Bottom sheet (swipe up) |
| Chat Area | Full width, primary focus |
| Input Area | Sticky bottom |

Breakpoints to support: Mobile, Tablet, Laptop, Desktop, Ultra-wide.

---

## 14. DEPLOYMENT

- **Platform:** Vercel
- **Frontend:** React app deployed as static site on Vercel
- **Backend:** Node.js + Express as Vercel Serverless Functions OR separate Express server
- **Environment Variables:** Store Featherless AI API key in Vercel environment variables, never in frontend code

---

## 15. FOLDER STRUCTURE (RECOMMENDED)

```
se-chatbot-pro/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── AIRobot.jsx
│   │   │   ├── FeatureCards.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ChatArea.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   ├── InputArea.jsx
│   │   │   ├── RightPanel.jsx
│   │   │   ├── QuizMode.jsx
│   │   │   └── VoiceInput.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   └── ChatbotPage.jsx
│   │   ├── hooks/
│   │   │   ├── useChat.js
│   │   │   ├── useVoice.js
│   │   │   └── useChatHistory.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/
│   ├── routes/
│   │   └── chat.js
│   ├── controllers/
│   │   └── chatController.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 16. API INTEGRATION

**Featherless AI API** — used as AI backbone.

Backend proxy pattern (never expose API key to frontend):

```js
// backend/routes/chat.js
router.post('/chat', async (req, res) => {
  const { messages } = req.body;
  const response = await axios.post('https://api.featherless.ai/v1/chat/completions', {
    model: '<selected-model>',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages
    ]
  }, {
    headers: { Authorization: `Bearer ${process.env.FEATHERLESS_API_KEY}` }
  });
  res.json(response.data);
});
```

Frontend calls `/api/chat` via Axios. Full conversation history passed each request for context.

---

## 17. TEAM

| Name | Role |
|---|---|
| Samarth Rai | Team Member |
| Somya Kothari | Team Member |
| Prateek Agrawal | Team Member |
| Sujal Rathore | Team Member |
| Shiv Kudesh | Team Member |

---

*End of PRD — SE ChatBot Pro v1.0*
