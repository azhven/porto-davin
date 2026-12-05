# Davin — Personal Portfolio (`DIP`)

Personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

- **Positioning:** Informatics Student | Developer & Technology Enthusiast
- **Tagline:** *Always curious, always exploring, always learning.*
- **Design Direction:** Modern Experimental + Editorial, strict monochrome (Light & Dark mode)
- **Typography:** Geist Sans, Geist Mono, Instrument Serif

## Getting Started

1. Copy `.env.example` to `.env.local` if environment overrides are needed:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `public/` — Static assets (`images/`, `icons/`, `logos/`, `files/`)
- `src/app/` — Next.js App Router pages, layout, and global styles
- `src/components/` — Global, navigation, terminal, and project UI components
- `src/data/` — Structured JSON content (`profile.json`, `home-config.json`, `projects.json`, etc.)
- `src/content/` — Markdown files for detailed project case studies and experience notes
- `src/lib/` — Data loaders, metadata builders, and utilities
- `src/hooks/` — Custom React hooks
- `src/types/` — Shared TypeScript interfaces
- `src/styles/` — Design tokens (`tokens.css`)
