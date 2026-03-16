# AI Software Factory — Lite

A lightweight implementation of the **AI Software Factory** paradigm. Humans write specifications; AI agents generate implementation plans and run scenario-based validation.

> **Specify → Plan → Validate**

![License](https://img.shields.io/badge/license-MIT-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![Vite](https://img.shields.io/badge/Vite-5-646cff)

---

## What is the AI Software Factory?

The AI Software Factory is a development paradigm where:

- **Humans** define *what* the system should do (specifications)
- **AI agents** determine *how* to implement it (plans)
- **Scenario validation** tests behavioral correctness rather than code structure

This "lite" version distills the core loop into a browser-based tool powered by the Anthropic API.

---

## Features

- **Phase 1 — Specify**: Write a free-text description and/or structured step-by-step breakdown of your system
- **Phase 2 — Plan**: An AI agent generates a structured implementation plan (Overview, Components, Data Model, Key Interfaces, Edge Cases)
- **Phase 3 — Validate**: The agent generates 6 realistic end-to-end scenarios and auto-verifies each one, showing pass/fail with reasoning
- Re-verify failed scenarios after refining your specification
- Dark mode support
- Fully responsive

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/ai-software-factory.git
cd ai-software-factory
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your Anthropic API key

```bash
cp .env.example .env.local
```

Open `.env.local` and replace `your_api_key_here` with your key from [console.anthropic.com](https://console.anthropic.com).

```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

> ⚠️ **Security note**: This app calls the Anthropic API directly from the browser. Your API key is exposed in the client bundle. This is fine for local development and personal use. For a production deployment, proxy API calls through a backend server and keep the key server-side.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### 5. Build for production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
ai-software-factory/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx          # App header / wordmark
│   │   ├── Header.module.css
│   │   ├── PhaseBar.jsx        # Phase navigation (Specify → Plan → Validate)
│   │   ├── PhaseBar.module.css
│   │   ├── SpecifyPanel.jsx    # Phase 1: free-text + structured steps editor
│   │   ├── SpecifyPanel.module.css
│   │   ├── PlanPanel.jsx       # Phase 2: AI-generated implementation plan
│   │   ├── PlanPanel.module.css
│   │   ├── ValidatePanel.jsx   # Phase 3: scenario checklist + auto-verify
│   │   ├── ValidatePanel.module.css
│   │   ├── UI.jsx              # Shared components (Button, Card, Badge, etc.)
│   │   └── UI.module.css
│   ├── hooks/
│   │   └── useFactory.js       # Core state machine + all API calls
│   ├── lib/
│   │   ├── claude.js           # Anthropic API client
│   │   └── prompts.js          # Prompt templates (plan, scenarios, verify)
│   ├── App.jsx
│   ├── App.module.css
│   ├── index.css               # Global design system / CSS variables
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## How It Works

### Specification Layer
Users provide two complementary inputs:
- **Free-text**: Describes the system intent in plain English
- **Structured steps**: Breaks down user/system interactions sequentially

### AI Coding Agent (Plan)
The spec is sent to `claude-sonnet-4-20250514` with a structured prompt that produces a 5-section implementation plan. Prompt templates live in `src/lib/prompts.js` — easy to customize.

### Scenario Validation Engine
A second agent call generates 6 behavioral test scenarios. Each scenario is then verified independently — the agent reasons about whether the plan covers the scenario and returns a `pass`/`fail` with explanation.

### Iterative Correction Loop
Failed scenarios can be re-verified after the user revises the specification, closing the feedback loop.

---

## Customization

### Change the model
Edit `MODEL` in `src/lib/claude.js`.

### Change the number of scenarios
Edit the prompt in `src/lib/prompts.js` (`buildScenariosPrompt`) — change `exactly 6` to any number, and update the schema comment.

### Extend the plan sections
Edit `buildPlanPrompt` in `src/lib/prompts.js` to add or rename sections.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [React 18](https://react.dev) | UI framework |
| [Vite 5](https://vitejs.dev) | Dev server + bundler |
| [react-markdown](https://github.com/remarkjs/react-markdown) | Render plan markdown |
| [Anthropic API](https://docs.anthropic.com) | AI agent calls |
| CSS Modules | Scoped component styles |

---

## Roadmap

- [ ] Export plan as Markdown / PDF
- [ ] Editable scenarios before auto-verify
- [ ] History / saved sessions (localStorage)
- [ ] Streaming plan output
- [ ] Custom scenario count
- [ ] Backend proxy for production API key safety

---

## License

MIT
