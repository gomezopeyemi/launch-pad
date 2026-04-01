# 🚀 LaunchPad

> Build landing pages that convert. Ship before coffee gets cold.

LaunchPad is a Next.js landing page system for early-stage founders, indie hackers, and startup builders. Answer 5 questions, pick a template, and deploy to Vercel in minutes.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Startup Mode** | Answer 5 questions → get a full landing page generated instantly |
| **3 Templates** | SaaS, AI Product, Personal Startup — production-ready |
| **MDX Editing** | Edit content in markdown, drop in React components |
| **Theme System** | Light/dark mode + 3 color presets |
| **Live Preview** | See changes in real-time before deploying |
| **One-click Deploy** | Push to Vercel in under 60 seconds |
| **Prebuilt Sections** | Hero, Features, Pricing, Testimonials, FAQ, CTA |

---

## 🏗️ Project Structure

```
launchpad/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout with ThemeProvider
│   ├── page.tsx                  # Homepage / marketing page
│   ├── globals.css               # Global styles + CSS variables
│   ├── dashboard/
│   │   └── page.tsx              # Template picker dashboard
│   ├── startup-mode/
│   │   └── page.tsx              # 5-question Startup Mode wizard
│   └── templates/
│       ├── saas/page.tsx         # SaaS template
│       ├── ai-product/page.tsx   # AI Product template
│       └── personal/page.tsx     # Personal Startup template
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Sticky nav with theme/color controls
│   │   └── Footer.tsx            # Footer
│   ├── sections/                 # Reusable landing page sections
│   │   ├── Hero.tsx              # Hero section
│   │   ├── Features.tsx          # Features grid
│   │   ├── Pricing.tsx           # Pricing tiers
│   │   ├── Testimonials.tsx      # Social proof cards
│   │   ├── FAQ.tsx               # Accordion FAQ
│   │   └── CTA.tsx               # Call-to-action banner
│   └── ui/
│       └── PreviewPage.tsx       # Startup Mode generated preview
│
├── content/
│   └── pages/
│       └── example.mdx           # Example MDX landing page
│
├── lib/
│   ├── utils.ts                  # cn(), slugify(), capitalize()
│   └── templates.ts              # Template registry + types
│
├── mdx-components.tsx            # MDX component provider (required)
├── next.config.js                # Next.js config with MDX
├── tailwind.config.js            # Tailwind config + color presets
└── tsconfig.json                 # TypeScript config
```

---

## ⚡ Quick Start

### 1. Clone & Install

```bash
# Clone the repo
git clone https://github.com/your-username/launchpad.git
cd launchpad

# Install dependencies
npm install
# or
pnpm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you're live.

### 3. Explore

| Page | URL |
|---|---|
| Homepage | `http://localhost:3000` |
| Template picker | `http://localhost:3000/dashboard` |
| Startup Mode wizard | `http://localhost:3000/startup-mode` |
| SaaS template | `http://localhost:3000/templates/saas` |
| AI Product template | `http://localhost:3000/templates/ai-product` |
| Personal template | `http://localhost:3000/templates/personal` |

---

## 🧠 Startup Mode — How It Works

Startup Mode is the fastest path to a landing page:

1. Go to `/startup-mode`
2. Answer 5 questions:
   - **Startup name** — e.g. "Acme"
   - **What it does** — e.g. "The easiest way to manage team tasks"
   - **Target audience** — e.g. "Remote teams"
   - **Key benefit** — e.g. "Save 5 hours a week"
   - **CTA label** — e.g. "Get early access"
3. LaunchPad generates a complete landing page instantly
4. Preview it live, then either:
   - **Export code** — download a `.tsx` file you can drop into any project
   - **Deploy to Vercel** — one click to go live

### Extending Startup Mode with AI

The current implementation uses smart template logic. To add real AI generation, swap the `generateExportCode()` function in `PreviewPage.tsx` with an API call:

```typescript
// In components/ui/PreviewPage.tsx

const response = await fetch('/api/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(answers),
});

const { page } = await response.json();
```

Then create `app/api/generate/route.ts` to call your AI provider (OpenAI, Anthropic, etc).

---

## 🎨 Theme System

### Light / Dark Mode

LaunchPad uses `next-themes` for light/dark mode. The toggle is in the Navbar.

Themes are controlled via CSS variables in `app/globals.css`:

```css
:root {
  --color-bg: #ffffff;
  --color-text: #0f172a;
  --color-accent: #2563eb;
  /* ... */
}

.dark {
  --color-bg: #09090b;
  --color-text: #fafafa;
  --color-accent: #60a5fa;
  /* ... */
}
```

### Color Presets

Three presets are available, toggled via the color swatches in the Navbar:

| Preset | CSS class | Accent |
|---|---|---|
| Startup Blue | (default) | `#2563eb` |
| Hacker Green | `data-theme="hacker"` | `#22c55e` |
| Sunset Orange | `data-theme="sunset"` | `#f97316` |

To add a new preset, add an entry to `COLOR_PRESETS` in `components/layout/Navbar.tsx` and a new `[data-theme="your-preset"]` block in `globals.css`.

---

## 📝 MDX Editing

Edit `content/pages/example.mdx` to see MDX in action. You can mix markdown with React components:

```mdx
---
title: "My Startup"
description: "The fastest way to..."
---

import { Hero } from '@/components/sections/Hero'

<Hero
  headline="Your compelling headline here."
  subheadline="Supporting copy that builds desire."
  ctaPrimary={{ label: "Get started", href: "#" }}
/>

## A markdown section

Regular **markdown** works too. Write freely, drop in components when you need them.

<CTA
  headline="Ready to launch?"
  ctaLabel="Start free"
  ctaHref="#"
/>
```

All section components (`Hero`, `Features`, `Pricing`, etc.) are pre-registered in `mdx-components.tsx` — no imports needed in MDX files.

---

## 🧩 Adding a New Section Component

1. Create `components/sections/YourSection.tsx`
2. Export a React component with typed props
3. Register it in `mdx-components.tsx`
4. Use it in any template or MDX file

```tsx
// components/sections/YourSection.tsx
'use client';

interface YourSectionProps {
  headline: string;
}

export function YourSection({ headline }: YourSectionProps) {
  return (
    <section className="py-24 px-6">
      <h2 style={{ color: 'var(--color-text)' }}>{headline}</h2>
    </section>
  );
}
```

---

## 🚀 Deployment — Vercel (Recommended)

### Option A: One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/launchpad)

### Option B: Manual deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy (from project root)
vercel

# Deploy to production
vercel --prod
```

### Option C: Connect GitHub (recommended for teams)

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repo
4. Click **Deploy**

Vercel auto-detects Next.js. No configuration needed.

### Environment Variables

If you add AI features, set env vars in Vercel:

```bash
vercel env add OPENAI_API_KEY
vercel env add ANTHROPIC_API_KEY
```

Or set them in the Vercel dashboard under **Settings → Environment Variables**.

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| `next` | ^14 | Framework + App Router |
| `react` | ^18 | UI library |
| `framer-motion` | ^11 | Animations |
| `@next/mdx` | ^14 | MDX support |
| `next-themes` | ^0.3 | Dark mode |
| `gray-matter` | ^4 | MDX frontmatter parsing |
| `clsx` | ^2 | Conditional class names |
| `tailwind-merge` | ^2 | Tailwind class deduplication |
| `tailwindcss` | ^3 | Utility CSS |

---

## 🛣️ Roadmap

- [ ] Real AI generation in Startup Mode (OpenAI / Claude)
- [ ] Drag-and-drop section reordering
- [ ] More templates (Newsletter, Mobile App, Agency)
- [ ] Custom domain support
- [ ] Analytics dashboard
- [ ] Team collaboration mode
- [ ] Component library export (shadcn-style)

---

## 🤝 Contributing

PRs welcome. Open an issue first for large changes.

```bash
# Fork the repo, then:
git checkout -b feature/your-feature
git commit -m "feat: add your feature"
git push origin feature/your-feature
# Open a PR
```

---

## 📄 License

MIT — use it, remix it, ship it.

---

Built with ❤️ by founders, for founders. Ship something today.
