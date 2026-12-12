# Aditya Kurlekar – Personal Portfolio

A modern, responsive personal portfolio website showcasing my work as a Data Analyst and Data Science professional. Built with Next.js 16, React 19, and Tailwind CSS 4, featuring an Obsidian Minimal design system with dark/light mode support.

---

## Overview

This portfolio highlights my end-to-end data projects, technical skills, professional experience, and certifications. Designed with a clean, recruiter-friendly interface that emphasizes content over decoration — no dashboards, no progress bars, no gaming-style UI.

**Live Website:** https://aditya-portfolio-eight-ashy.vercel.app
**Repository:** https://github.com/Aditya-Kurlekar/Aditya-portfolio

---

## Key Features

| Feature | Description |
|---------|-------------|
| **Obsidian Minimal Design** | Monochromatic black/white/grey palette; clean typography; subtle borders; refined contrast |
| **Dark & Light Modes** | System-aware theme switching with manual override; persisted in localStorage |
| **Responsive Layout** | Mobile-first breakpoints (sm/md/lg/xl/2xl); fluid typography; accessible navigation |
| **Contact Form (EmailJS)** | Client-side validation, loading/success/error states, duplicate-submission prevention |
| **Project Showcase** | Featured + all projects with GitHub links, live demos, tech stacks, problem statements |
| **Skills Section** | 44 skills organized across 9 categories (no proficiency bars or percentages) |
| **Experience Timeline** | Alternating layout with role, company, dates, responsibilities, technologies |
| **Certifications** | Verified credentials with issuer, date, credential ID, verification links |
| **Smooth Animations** | Framer Motion transitions respecting `prefers-reduced-motion` |
| **SEO & Metadata** | Open Graph, Twitter cards, structured metadata per page |
| **PWA Ready** | Web manifest, Apple touch icon, favicon set |

---

## Technology Stack

| Category | Technologies |
|----------|--------------|
| **Framework** | Next.js 16 (App Router), React 19 |
| **Styling** | Tailwind CSS 4, CSS Variables (design tokens) |
| **Animations** | Framer Motion 13 |
| **Forms & Validation** | React Hook Form 7, Zod 4, @hookform/resolvers |
| **Email** | @emailjs/browser 5 |
| **Icons** | Lucide React |
| **Charts** | Recharts 3 |
| **Type Safety** | TypeScript 5 (strict mode) |
| **Linting** | ESLint 9 (Next.js config) |
| **Fonts** | Geist Sans & Geist Mono (next/font) |
| **Deployment** | Vercel |

---

## Installation & Local Setup

### Prerequisites

- Node.js 18.17 or later
- npm 9+ (or yarn/pnpm/bun)

### Clone & Install

```bash
# Clone the repository
git clone https://github.com/Aditya-Kurlekar/Aditya-portfolio.git
cd Aditya-portfolio

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```bash
cp .env.local.example .env.local
```

Add your EmailJS credentials (get them from [EmailJS Dashboard](https://dashboard.emailjs.com/)):

```env
# EmailJS Configuration
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

> **Note:** The EmailJS template must accept these variables: `from_name`, `from_email`, `subject`, `message`.

### Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Build for Production

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## Project Structure

```
Aditya-portfolio/
├── public/
│   ├── favicon.ico
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── og-image.png
│   ├── site.webmanifest
│   ├── resume.pdf
│   └── projects/
│       ├── blinkit-cover.svg
│       ├── mental-health-cover.svg
│       └── moodline-cover.svg
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles, CSS variables, Obsidian Minimal theme
│   │   ├── layout.tsx           # Root layout, metadata, providers
│   │   ├── page.tsx             # Home page (all sections)
│   │   └── projects/
│   │       └── [id]/
│   │           └── page.tsx     # Dynamic project detail pages
│   ├── components/
│   │   ├── layout/
│   │   │   ├── navbar.tsx       # Fixed header, theme toggle, mobile menu
│   │   │   └── footer.tsx       # Footer with links, social, resume download
│   │   ├── sections/
│   │   │   ├── hero.tsx         # Hero with intro, actions, social links
│   │   │   ├── about.tsx        # Focus areas, tech stack, currently exploring
│   │   │   ├── skills.tsx       # 9-category skills grid (tags only)
│   │   │   ├── projects.tsx     # Featured + all projects grid
│   │   │   ├── project-detail.tsx
│   │   │   ├── experience.tsx   # Timeline layout
│   │   │   ├── education.tsx    # Education cards + coursework
│   │   │   ├── certifications.tsx
│   │   │   └── contact.tsx      # Contact methods + EmailJS form
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── badge.tsx
│   │       ├── card.tsx
│   │       ├── contact-form.tsx
│   │       ├── gradient-text.tsx
│   │       ├── glow-border.tsx
│   │       ├── hero-background.tsx
│   │       ├── logo.tsx
│   │       ├── project-card.tsx
│   │       ├── theme-provider.tsx
│   │       └── theme-toggle.tsx
│   ├── data/
│   │   ├── personal.ts          # Name, bio, links, resume path
│   │   ├── skills.ts            # 44 skills, 9 categories
│   │   ├── projects.ts          # 3 projects with metadata
│   │   ├── experience.ts        # Cravita Technologies internship
│   │   ├── education.ts         # V.V.P.I.E.T B.Tech CSE
│   │   └── certifications.ts    # Fortune Cloud Technologies cert
│   ├── lib/
│   │   └── utils.ts             # cn() className utility
│   └── types/
│       └── index.ts             # TypeScript interfaces
├── .env.local                   # Local env (gitignored)
├── .env.local.example           # Placeholder template
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## EmailJS Setup

1. Create an [EmailJS account](https://www.emailjs.com/)
2. Add an email service (Gmail, Outlook, etc.) → note the **Service ID**
3. Create an email template with these variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{subject}}`
   - `{{message}}`
   → note the **Template ID**
4. Get your **Public Key** from Account → API Keys
5. Add all three to `.env.local` (see [Environment Variables](#environment-variables))

---

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in [Vercel Dashboard](https://vercel.com/new)
3. Add Environment Variables in Project Settings → Environment Variables:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
4. Deploy

### Other Platforms

Any platform supporting Next.js (Netlify, Railway, Docker, etc.) works. Ensure:
- Node.js 18.17+
- Environment variables configured
- Build command: `npm run build`
- Output: `.next` (default)

---

## Contact

| Platform | Link |
|----------|------|
| **Email** | [adityakurlekar053@gmail.com](mailto:adityakurlekar053@gmail.com) |
| **LinkedIn** | [linkedin.com/in/aditya-kurlekar](https://www.linkedin.com/in/aditya-kurlekar) |
| **GitHub** | [github.com/Aditya-Kurlekar](https://github.com/Aditya-Kurlekar) |
| **Portfolio** | [aditya-portfolio-eight-ashy.vercel.app](https://aditya-portfolio-eight-ashy.vercel.app) |

---

*Built with Next.js, Tailwind CSS, and Framer Motion. Designed for clarity, accessibility, and recruiter-friendly presentation.*