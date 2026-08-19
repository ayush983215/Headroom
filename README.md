# Headroom

**Your brain has a battery. Headroom helps you stop draining it to zero.**

Headroom is a cognitive load and burnout prevention tool built around a simple metaphor: your mental energy works like a battery. It forecasts burnout risk before it hits by analyzing your calendar load, and it can actively step in — blocking recovery time and going quiet on Slack — when you need to recharge.

---

## The Problem

Most productivity tools optimize for getting more done. Headroom optimizes for staying capable of doing it — by treating focus and recovery as a finite resource that needs to be tracked, forecasted, and protected, not just scheduled around.

## Features

- **Brain-as-Battery Model** — Your day-to-day cognitive load is modeled like a battery charge: meetings, deep work, and context-switching drain it; breaks and recovery time recharge it.
- **Predictive Burnout Forecasting** — Pulls in your Google Calendar to project where your "charge" is headed over the coming days, not just where it is right now.
- **Shield Mode** — When your battery is running low, Shield Mode automatically blocks out recovery time on your calendar and silences Slack notifications, so recovery actually happens instead of getting scheduled over.
- **At-a-glance Visualization** — Charts and dashboards (via Recharts) make your cognitive load trend easy to read, not just another number.
- **Chrome Extension** — A lightweight companion extension for quick status checks and controls without switching to the full app.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 |
| Styling / UI | Tailwind CSS, Shadcn/ui |
| Data Visualization | Recharts |
| Database | MongoDB |
| Auth | NextAuth |
| Integrations | Google Calendar API, Slack Web API |
| Browser Extension | Chrome Extension (Manifest V3) |
| Deployment | Vercel |

## How It Works

1. **Connect your calendar** — Headroom reads your Google Calendar to understand your meeting and work load.
2. **Track the charge** — A cognitive load score is computed and tracked over time, visualized as a battery level.
3. **Forecast ahead** — Based on upcoming calendar density, Headroom projects where your charge is trending, flagging risk before you're already burnt out.
4. **Shield when it matters** — Once charge drops below a threshold, Shield Mode kicks in: it blocks recovery time on your calendar and mutes Slack so the recovery window isn't interrupted.

## Getting Started

### Prerequisites

- Node.js 18+
- A MongoDB instance (local or hosted, e.g. MongoDB Atlas)
- A Google Cloud project with the Calendar API enabled (for OAuth credentials)
- A Slack app/workspace with the Web API enabled (for Shield Mode's Slack integration)

### Installation

```bash
git clone <repo-url>
cd headroom
npm install
```

### Environment Variables

Create a `.env.local` file in the project root with your own credentials:

```env
MONGODB_URI=
NEXTAUTH_URL=
NEXTAUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
SLACK_CLIENT_ID=
SLACK_CLIENT_SECRET=
```

### Run Locally

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

### Chrome Extension

The MV3 extension lives in its own directory. Load it locally via `chrome://extensions` → **Load unpacked** and point it at the extension build folder.

## Roadmap

- [ ] Expand load-forecasting model beyond calendar signals
- [ ] Team/manager view for aggregate burnout risk
- [ ] Additional integrations beyond Slack + Google Calendar
- [ ] Mobile companion app

## License

Add your chosen license here (e.g. MIT).
