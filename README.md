# SH-001 Sample House — Project Dashboard

> **Corporate project performance dashboard** for the Sample House (SH-001) development project by **Nawaf Trading Company**.

## 🚀 Features

- **Next.js 15** — Latest version with App Router and improved performance
- **React 19** — Latest React version with enhanced capabilities
- **TypeScript** — Full type safety across all components
- **Tailwind CSS v4** — Utility-first CSS framework for rapid UI development
- **3D Construction Scene** — Interactive Three.js / React Three Fiber animation
- **Animated KPI Counters** — Odometer-style counters with IntersectionObserver
- **Financial S-Curve** — Planned Value vs. Earned Value vs. Actual Cost (EVM)
- **Primavera P6 Timeline** — 5-phase WBS activity timeline with scroll-triggered animations
- **WBS Cost Breakdown** — Itemized budget vs. actual with variance indicators
- **Glassmorphism UI** — Dark navy + orange brand palette with glass panels

## 🛠️ Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:4028](http://localhost:4028) with your browser to see the result.

## 📁 Project Structure

```
sh001-website/
├── public/                  # Static assets
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles, brand tokens, animations
│   │   ├── layout.tsx       # Root layout — Google Fonts, SEO metadata
│   │   └── page.tsx         # Main dashboard page
│   ├── components/
│   │   ├── HeroScene3D.tsx  # Three.js 3D construction simulation
│   │   ├── KPICounter.tsx   # Animated odometer KPI cards
│   │   ├── SCurveChart.tsx  # Financial S-Curve (Recharts)
│   │   ├── ProjectTimeline.tsx # P6 WBS phase timeline
│   │   └── WBSTable.tsx     # Work Breakdown Structure cost table
├── next.config.ts           # Next.js configuration
├── package.json             # Project dependencies and scripts
├── postcss.config.mjs       # PostCSS configuration
└── tsconfig.json            # TypeScript configuration
```

## 🧩 Page Editing

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## 🎨 Brand Guidelines

| Token | Value |
|-------|-------|
| Primary (Navy) | `#001F3F` |
| Secondary (Orange) | `#FF851B` |
| Background | `#0a0f1e` |
| Surface (Glass) | `rgba(255,255,255,0.05)` |
| Headings | Montserrat 600–800 |
| Body | Inter 400–600 |

## 📦 Available Scripts

- `npm run dev` — Start development server on port **4028**
- `npm run build` — Build the application for production
- `npm run start` — Start the production server
- `npm run serve` — Start the production server on port 4028
- `npm run lint` — Run ESLint to check code quality
- `npm run lint:fix` — Fix ESLint issues automatically
- `npm run format` — Format code with Prettier

## 📱 Deployment

Build the application for production:

```bash
npm run build
npm run serve
```

## 📊 Project Data (SH-001)

| Metric | Value |
|--------|-------|
| Total Budget | 26,623.50 KWD |
| Actual Cost | 25,623.50 KWD |
| Cost Saving | 1,000.00 KWD |
| CPI | 1.039 |
| Duration | 18 weeks (Jan–May 2026) |
| Completion | 100% |

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org/)

## 🙏 Acknowledgments

- Built with [Rocket.new](https://rocket.new)
- Powered by Next.js 15 and React 19
- Styled with Tailwind CSS v4
- 3D by Three.js / React Three Fiber
- **Client:** Nawaf Trading Company, Kuwait

# sample-house-SH001
