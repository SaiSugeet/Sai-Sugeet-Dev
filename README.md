# Sai Sugeet — Portfolio
### `saisugeet.vercel.app`

> Retro terminal-aesthetic personal portfolio — built as an authenticated SSH session into my personal server.

[![Deploy Status](https://img.shields.io/badge/deploy-vercel-00FF41?style=flat-square&logo=vercel&logoColor=black)](https://saisugeet.vercel.app)
[![React](https://img.shields.io/badge/react-18-00FF41?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/vite-5-00FF41?style=flat-square&logo=vite&logoColor=black)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/tailwind-v3-00FF41?style=flat-square&logo=tailwindcss&logoColor=black)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/framer_motion-v11-00FF41?style=flat-square)](https://www.framer.com/motion/)
[![License](https://img.shields.io/badge/license-MIT-00FF41?style=flat-square)](./LICENSE)

---

```
Establishing connection...
Connection secured. [AES-256-GCM]
Authenticating user...
ACCESS GRANTED — Welcome to saisugeet@portfolio
```

---

## About

Personal portfolio of **Gangavarapu Sai Sugeet** — B.E. Electrical & Electronics Engineering student at New Horizon College of Engineering, Bengaluru (2023–2027), specializing in **Edge AI Systems Engineering**, **Cybersecurity**, and **IoT**.

The portfolio is designed as a retro CRT terminal session. Every design decision is domain-authentic: a cybersecurity engineer's portfolio that looks like a cybersecurity engineer built it.

**Live:** [saisugeet.vercel.app](https://saisugeet.vercel.app)

---

## Features

### Design
- Phosphor green CRT aesthetic — `#0A0A0A` background, `#00FF41` primary
- CRT scanline overlay — pure CSS, zero JS cost
- Two-font system — Press Start 2P (headings) + JetBrains Mono (body)
- Panel decorator language — `/// `, `>>> `, `*** `, `+++ ` hierarchy
- Custom crosshair cursor and styled green scrollbar
- Fully responsive — desktop, tablet, mobile

### Interactions
- **Boot sequence** — 3-step terminal authentication on first visit (skippable, localStorage persisted)
- **Interactive terminal bar** — press `/` anywhere to open, `Esc` to close
- **Typing effects** — hero subtitle, about section typed on scroll-enter
- **Glitch hover** — project card titles
- **3D flip cards** — certifications section
- **Skill progress bars** — animate fill on viewport enter (Framer Motion)
- **Timeline nodes** — staggered pop-in animation

### Terminal Commands

| Command | Output |
|---|---|
| `help` | List all available commands |
| `whoami` | System profile and identity |
| `ls` | All portfolio sections |
| `ls projects` | 13 projects with status |
| `ls internships` | 5 internships |
| `ls certs` | 24 certifications |
| `cat about.txt` | Full about section |
| `cat resume.txt` | Resume summary |
| `skills` | Technical skill matrix |
| `contact` | Contact information |
| `download resume` | Downloads resume PDF |
| `status` | Current active build |
| `clear` | Clears terminal history |
| `exit` / `q` | Closes terminal |

**Keyboard:** `↑↓` cycle command history · `Tab` autocomplete · `Esc` close terminal · `/` open terminal

### Sections
1. **Boot Screen / Hero** — authentication sequence + CTAs + live status
2. **About Me** — system profile panel + professional bio with typing effect
3. **Skills** — 5 categorized skill matrices with Unicode proficiency bars
4. **Projects** — 13 featured projects with problem/solution/stack/outcome depth
5. **Experience** — 5 internships on an animated vertical timeline
6. **Certifications** — 24 certs with 3D flip-card display
7. **Hackathons** — 4 competition entries
8. **Contact** — Formspree form + direct links + resume download

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS v3 + CSS Custom Properties |
| Animations | Framer Motion v11 |
| Routing | React Router v6 (HashRouter) |
| Icons | Lucide React |
| Fonts | Google Fonts — Press Start 2P + JetBrains Mono |
| SEO | react-helmet-async |
| Contact Form | Formspree |
| Deployment | Vercel |

---

## Local Development

### Prerequisites
- Node.js 18+
- npm 9+

### Setup

```bash
# Clone the repo
git clone https://github.com/SaiSugeet/saisugeet-portfolio.git
cd saisugeet-portfolio

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and set your Formspree form ID:
# VITE_FORMSPREE_ID=your_form_id_here

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build for Production

```bash
npm run build
npm run preview
```

---

## Deployment (Vercel)

1. Push this repository to GitHub
2. Import the repo at [vercel.com](https://vercel.com)
3. Add environment variable in Vercel → Project Settings → Environment Variables:
   - `VITE_FORMSPREE_ID` = your Formspree form ID
4. Deploy — Vercel auto-detects the Vite configuration

Auto-deploy is enabled on every push to `main`.

---

## Project Structure

```
saisugeet-portfolio/
├── public/
│   ├── favicon.svg          # Green terminal cursor favicon
│   ├── og-image.jpeg        # 1200×630 Open Graph preview image
│   ├── resume.pdf           # Resume PDF
│   └── robots.txt
├── scripts/
│   └── resize-og.js         # One-shot OG image resize utility (sharp)
├── src/
│   ├── components/
│   │   ├── layout/          # BootScreen, NavBar, StatusBar, ScanlineOverlay
│   │   ├── terminal/        # TerminalBar, TerminalEngine, TerminalOutput
│   │   └── ui/              # Panel, Badge, TypingText, GlitchText, BlinkingCursor
│   ├── data/                # All content — projects, skills, experience, certs, hackathons, terminal
│   ├── hooks/               # useTypingEffect, useScrollSpy, useTerminal
│   ├── sections/            # Hero, About, Skills, Projects, Experience, Certifications, Hackathons, Contact
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css            # CSS variables, scanline, scrollbar, animations
├── index.html               # SEO metadata, OG tags, font imports
├── tailwind.config.js
├── vite.config.js
├── vercel.json              # SPA rewrite rule
└── .env.example
```

---

## Content Data Files

All content is decoupled from UI components. Edit only these files to update content:

| File | Controls |
|---|---|
| `src/data/projects.js` | 13 project cards |
| `src/data/experience.js` | 5 internship timeline nodes |
| `src/data/certifications.js` | 24 certification flip cards |
| `src/data/hackathons.js` | 4 hackathon table rows |
| `src/data/skills.js` | 5 skill categories + proficiency levels |
| `src/data/terminal-commands.js` | All terminal command responses |

To add a new project, append an entry to `projects.js` — the grid auto-reflows.

---

## Performance

| Metric | Result |
|---|---|
| Build size (gzipped) | ~72 KB CSS + ~116 KB motion + ~147 KB vendor |
| Total dist | 552 KB |
| Build time | ~2.3s |
| Sections below fold | All lazy-loaded via React.lazy + Suspense |
| Animations | Respect `prefers-reduced-motion` |

---

## Accessibility

- WCAG AA contrast — `#C8F7C8` on `#0A0A0A`
- Full keyboard navigation
- `role="log"` and `aria-live="polite"` on terminal output
- All animations respect `prefers-reduced-motion` (CSS + Framer Motion)
- Focus rings on all interactive elements
- `aria-label` on all icon-only buttons

---

## About Me

**Gangavarapu Sai Sugeet**

- B.E. Electrical & Electronics Engineering — New Horizon College of Engineering, Bengaluru (2023–2027)
- Edge AI Systems Engineering | Cybersecurity | IoT
- 5 internships: Microsoft Elevate, VOIS/Vodafone, IBM SkillsBuild, Shell India
- 24 certifications including AZ-104 Azure Administrator
- Recognized at Build for India Hackathon 2025

**Contact:** [saisugeet20044@gmail.com](mailto:saisugeet20044@gmail.com)  
**GitHub:** [github.com/SaiSugeet](https://github.com/SaiSugeet)  
**LinkedIn:** [linkedin.com/in/saisugeet](https://linkedin.com/in/saisugeet/)

---

## License

MIT License — free to use and adapt with attribution.

---

```
> session terminated
> goodbye, saisugeet@portfolio
```
