# 📊 Anthropic Proxy Analysis

Interactive analysis dashboard for the 3 best public stock proxies to gain indirect exposure to Anthropic via call options.

**Proxies analyzed:** Amazon (AMZN) · Salesforce (CRM) · SK Telecom (SKM)

## Features

- 🎚️ **Dynamic valuation slider** — adjust Anthropic's valuation from $100B to $1.2T and watch all metrics update in real time
- 📰 **Article count scoring** — quantitative "priced-in" measurement based on media coverage
- 🌐 **Bilingual FR/EN** — toggle between French and English
- 📐 **Scenario buttons** — Bear, Current, S-1, Secondary, IPO Bull, Moon
- 📊 **Full comparison table** — all metrics recalculated dynamically

## Deploy to Vercel (3 minutes)

### Option A: Via GitHub (recommended)

1. Create a new repo on [github.com/new](https://github.com/new)
2. Push this project:
   ```bash
   cd anthropic-proxy
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com) → **Add New Project** → Import your GitHub repo
4. Vercel auto-detects Vite → Click **Deploy**
5. Done! You get a URL like `https://your-project.vercel.app`

### Option B: Via Vercel CLI

```bash
npm i -g vercel
cd anthropic-proxy
vercel
```

Follow the prompts. That's it.

## Local Development

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

## Data Sources

SEC filings, Bloomberg, Financial Times, The Information, Seeking Alpha, Seoul Economic Daily, Tracxn, Yahoo Finance, Robinhood, GuruFocus.

---

⚠️ **Disclaimer:** This is for informational purposes only and does not constitute investment advice. Options carry a risk of total capital loss. Consult a licensed financial advisor.
