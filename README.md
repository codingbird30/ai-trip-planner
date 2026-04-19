# AI Trip Planner (Multi-Agent)

A practical travel planning web app that simulates a multi-agent system. Three agents collaborate to plan your trip:

- **Planner Agent** — builds a day-wise itinerary
- **Budget Agent** — estimates a cost breakdown
- **Local Guide Agent** — suggests top places and local tips

## Tech stack

- React 18 + Vite
- Plain CSS (no framework)
- No backend — agents are deterministic JavaScript functions

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

The static site is output to `dist/`.

## Deploy to Render

### Option 1 — Static Site (recommended, free tier)

1. Push this repo to GitHub.
2. On Render → **New** → **Static Site**.
3. Connect your repo.
4. Render will detect `render.yaml` automatically. If asked manually:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Click **Create Static Site**.

The included `render.yaml` also configures SPA routing so deep links work.

### Option 2 — Web Service

If you deploy as a Web Service instead of Static Site:
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm run preview`

## Project structure

```
src/
  App.jsx
  main.jsx
  index.css
  components/
    TripForm.jsx
    AgentStatus.jsx
    Results.jsx
  agents/
    plannerAgent.js
    budgetAgent.js
    guideAgent.js
```

## Features

- Form validation (no empty inputs, days 1–30)
- Sequential agent status indicators with loading states
- Day-wise itinerary scaled to travel style (Relaxed / Adventure / Cultural)
- Budget breakdown: stay, food, transport, activities → total
- Top 5 places + 3 local tips (food, scams, best time to visit)
- Known destinations: Paris, Tokyo, Bali, Dubai, Goa, Kerala, London, New York, Rome, Kyoto (with sensible fallback for any other city)
- `localStorage` persistence — your last trip reloads on refresh
- Regenerate button
- Download itinerary as `.txt`
- Dark mode toggle (persisted)
- Mobile responsive
