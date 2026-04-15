# NexusHR AI — Enterprise HR Intelligence Platform

A full-stack, production-ready HR dashboard with AI chatbot (Claude Sonnet 4), analytics, admin panels, and more.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- An Anthropic API key (get one at https://console.anthropic.com)

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
```

The app opens at **http://localhost:3000**

---

## 🔑 API Key Configuration

The chatbot uses the Anthropic API. To enable it:

1. Go to **Settings** in the admin panel
2. Enter your Anthropic API Key in the field: `sk-ant-api03-...`
3. Click **Save Configuration**

> For quick testing, the app works without an API key — just the chatbot responses will fail gracefully.

---

## 👤 Demo Login Accounts

| Email | Password | Role |
|-------|----------|------|
| admin@nexuscorp.in | admin123 | Admin (full access) |
| arjun.sharma@nexuscorp.in | pass123 | Employee |
| priya.mehta@nexuscorp.in | pass123 | HR Manager |

---

## 📦 Features

### For All Users
- **AI Chat** — Live Claude Sonnet 4 chatbot personalized to your profile
- **Leave balance, salary, policy queries** — all answered in real-time
- **Dashboard** — overview of HR metrics

### Admin / HR Manager Only
- **Analytics** — Query trends, heatmaps, category breakdown, attrition, satisfaction
- **Employee Directory** — Full searchable table with profile detail panel
- **Departments** — Headcount, budget, open roles per department
- **Unresolved Queries** — Prioritized list, assign/resolve workflow
- **Login Sessions** — Real-time session monitoring, device tracking
- **Knowledge Base** — Manage AI policy documents
- **Settings** — AI config, SSO, integrations, security toggles

---

## 🛠 Tech Stack

- **React 18** (Create React App)
- **Recharts** — Charts and data visualizations
- **Lucide React** — Icon system
- **Claude Sonnet 4 API** (Anthropic) — Live AI responses
- **Custom CSS** — No Tailwind, pure CSS variables for theming

---

## 🌐 Production Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
# Drag the /build folder to app.netlify.com
```

### Environment Variable (optional)
Create a `.env` file to pre-configure the API key:
```
REACT_APP_ANTHROPIC_KEY=sk-ant-api03-your-key-here
```

Then in `ChatPage.jsx`, replace the fetch headers with:
```js
'x-api-key': process.env.REACT_APP_ANTHROPIC_KEY,
```

> ⚠️ Note: For production, route API calls through a backend server to protect your API key. Never expose it in client-side code for real deployments.

---

## 📁 Project Structure

```
nexushr/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── LoginPage.jsx     # Authentication UI
│   │   └── Sidebar.jsx       # Navigation
│   ├── data/
│   │   └── mockData.js       # All mock data + AI system prompt
│   ├── pages/
│   │   ├── Dashboard.jsx     # Overview dashboard
│   │   ├── ChatPage.jsx      # AI Chatbot
│   │   ├── AnalyticsPage.jsx # Charts & insights
│   │   ├── EmployeesPage.jsx # Employee directory
│   │   ├── AdminPages.jsx    # Departments, Unresolved, Sessions
│   │   └── ConfigPages.jsx   # Knowledge Base, Settings
│   ├── App.js                # Router & layout
│   ├── index.js              # Entry point
│   └── index.css             # Global design system
└── package.json
```

---

## 🎨 Design System

Built with CSS variables — edit theme in `src/index.css`:
- `--accent`: Primary color (indigo `#6366f1`)
- `--bg-base`: Darkest background
- `--font-display`: Syne (headings)
- `--font-body`: DM Sans (body text)
- `--font-mono`: DM Mono (code/numbers)

---

Built for IIM Ranchi AI Innovation Competition 2026 · NexusHR AI
