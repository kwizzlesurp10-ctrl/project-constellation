# Project Constellation

**Your AI projects. One beautiful command center.**

A production-ready, agent-powered dashboard for indie hackers and builders who run multiple projects at once.

## ✨ Features

- **Stunning dark/neon UI** — Cyberpunk + pride aesthetic
- **Advanced filtering & sorting** — Search, category, status, health, MRR, users
- **Rich Project Detail Modal** — Metrics, synergies, agent insights placeholder
- **SwarmForge Agent Prompts** included (ready to connect)
- **Fully typed** with TypeScript
- **Beautiful landing page** + dashboard

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll see the landing page.

Click **"Enter Mission Control"** to go to the dashboard.

## 📁 Project Structure

```
app/
├── page.tsx                 # Beautiful landing page
├── layout.tsx
└── my-projects/
    ├── page.tsx
    ├── components/
    │   ├── ProjectCard.tsx
    │   ├── ProjectFilters.tsx
    │   └── ProjectDetailModal.tsx
    └── lib/projects.ts      # Your real seed data

types/project.ts
prompts/swarmforge/          # Ready-to-use agent prompts
```

## 🧠 SwarmForge Integration

See the `prompts/swarmforge/` folder for production prompts:
- Project Intelligence Agent
- Amplify Opportunity Finder
- Synergy Matcher
- Constellation Health Pulse
- Quick Action Recommender

Wire the "Run SwarmForge Analysis" button to your actual agent endpoint when ready.

## 🛠 Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- Lucide Icons

## 📦 Deployment

Deploy easily to Vercel:

```bash
vercel
```

## Created for

Keith Severson • Local AI Integrations

Built with ❤️ and maximum agency.

---

**Status:** v1.0 — Complete & ready to ship.
