<div align="center">
  <img src="./src/assets/agami-logo-full-light.webp" alt="Agami (আগামি) — Skills for Life." width="340" />
  <h1>Agami (আগামি)</h1>
  <p><strong>Skills for Life.</strong></p>
  <p>
    An inclusive, bilingual (Bangla &amp; English) practical life-learning platform designed to help learners explore everyday skills, connect academic paths to real opportunities, and build confidence for work and life.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18.3-26334A?style=flat-square&logo=react&logoColor=white" alt="React 18.3" />
    <img src="https://img.shields.io/badge/TypeScript-5.6-26334A?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.6" />
    <img src="https://img.shields.io/badge/Vite-5.4-26334A?style=flat-square&logo=vite&logoColor=white" alt="Vite 5.4" />
    <img src="https://img.shields.io/badge/Three.js-R3F-26334A?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js &amp; React Three Fiber" />
    <img src="https://img.shields.io/badge/Status-Frontend%20Prototype-C7B786?style=flat-square" alt="Status: Frontend Prototype" />
  </p>
</div>

---

## About the Project

**Agami (আগামি)** — *"Skills for Life."* — is a bilingual web platform built to make essential everyday knowledge, communication practice, academic orientation, and early career exploration approachable for learners of any age and digital comfort level.

### Why Agami Exists
Practical life skills—such as basic first aid, everyday mental well-being habits, digital rights, structured public speaking, and connecting secondary/college study streams to real careers—are often scattered across dense PDFs, English-only resources, or credential-gated courses. Learners navigating key educational or career transitions frequently lack calm, structured guidance in their native language.

### Intended Audience
- **Students & young adults** exploring subject streams (Science, Business Studies/Commerce, Humanities/Arts, Technical/Vocational) and long-term career options.
- **Everyday self-directed learners** seeking concise, actionable lessons in Bengali (`bn-BD`) or English (`en`).
- **First-time or accessibility-sensitive users** who benefit from adjustable typography, high-contrast modes, optional read-aloud support, and zero-account browsing.

### Design Philosophy
Rather than behaving like a conventional video-and-quiz portal, Agami follows a **Discover → Learn → Question → Practise → Reflect & Grow** learning loop wrapped in a calm, high-readability aesthetic (*Celestial Radiance*):
- **Bangla-first & bilingual parity:** Instant switching between বাংলা and English across navigation, lessons, guided tools, and study resources.
- **Zero-barrier entry:** Core lessons and interactive guidance tools work immediately in guest mode with browser-local persistence—no mandatory sign-ups or paywalls.
- **Confidence-aware & transparent framing:** Interactive guidance surfaces clearly distinguish client-side prototype logic from qualified medical, legal, or human advising services.

---

## Key Features

### Implemented Interactive Tools & Workspaces

| Feature | Route / Entry | Description | Current Status |
| :--- | :--- | :--- | :--- |
| **Academic Explorer** | `/ask?tab=explorer` | Maps Science, Business Studies/Commerce, Humanities/Arts, Technical/Vocational, and cross-disciplinary Creative pathways across 10 broad sectors, highlighting related subjects, practical skills, and sample next steps. | **Implemented (Client-side data)** |
| **Career Counselor** | `/ask?tab=career` | 4-step guided self-reflection tool assessing personal interests, working styles, skills, and confidence levels to suggest exploratory career areas and practical skill steps. | **Prototype (Rule-based scoring)** |
| **Ask Agami** | `/ask` | Unified companion workspace with four conversation modes (*Ask*, *Explain*, *Practise*, *Guide*), lesson context awareness, suggested prompts, and safety boundary notices. | **Prototype (Local deterministic engine)** |
| **Speech Coach** | `/ask?tab=speech` | Teaches rhetorical foundations (Ethos, Pathos, Logos), organizational frameworks, timed speech planning, and instant written/transcribed draft checks. | **Prototype (Local text analysis + Web Speech)** |
| **Search & Learning Discovery** | `/` and `/explore` | Unified search bar with quick prompts, live keyword filtering across 6 practical domains (`DOMAINS`), 8 multi-part flagship lessons (`LESSONS`), and 4 structured learning paths (`LEARNING_PATHS`), plus filters for domain, difficulty, language, duration, and format. | **Implemented** |
| **8-Part Lesson Space** | `/learn/:lessonId` | Structured learning layout covering *What it is*, *Why it matters*, *Core principles*, *Real-life examples*, *Common misconceptions*, *Practice activity*, *Quiz check*, and *References*, with section completion tracking. | **Implemented** |
| **Interactive 3D Hero** | `/` (`HomeHero`) | Real-time Three.js / React Three Fiber woven dual-ribbon sculpture and atmospheric spheres with pointer parallax, scroll-linked rotation, responsive mobile framing, `prefers-reduced-motion` support, and a static SVG fallback when WebGL is unavailable. | **Implemented** |
| **Reading Accessibility & Voice** | Global header & `/profile` | Per-user settings for app zoom, text scale, line height, high contrast, link highlighting, light/dark themes, Bangla/English UI switching, browser Text-to-Speech (`speechSynthesis`), and optional microphone dictation (`SpeechRecognition`). | **Implemented** |
| **My Learning & Demo Profile** | `/my-learning` & `/profile` | Local progress tracking (in-progress, completed, and saved lessons, quiz outcomes, practice notes), domain focus selection, 4-step Guided Tour overlay, and optional local demo profile mode. | **Implemented (Local persistence)** |

---

## Screenshots and Preview

> **Note:** Pre-captured UI screenshots and a public deployment URL have not yet been committed to this repository. Notice any `.png` / `.webp` files in the root folder are design references or raw brand source assets rather than live app screenshots.

Once running locally via `npm run dev` or `npm run preview`, you can inspect the primary experiences directly:
- **Homepage & 3D Hero (`/#/`):** Transparent floating navigation bar, interactive Three.js ribbon centerpiece, quick search suggestions, 6-domain index, and daily learning challenge.
- **Explore Learning (`/#/explore`):** Filterable catalog across domains, learning paths, and flagship lessons (with a mobile slide-over filter sheet).
- **Ask Agami & Tools (`/#/ask` & `/#/ask?tab=career`):** Unified workspace hosting Ask & Explain, Speech Coach, Career Counselor, and Academic Explorer.
- **User Guide (`/#/guide`) & Profile (`/#/profile`):** Full onboarding guide, reading comfort sliders, voice selection, and light/dark theme previews.

---

## Technology Stack

| Layer | Technologies Actually Used |
| :--- | :--- |
| **Frontend** | React `18.3.1`, TypeScript `5.6.3`, React Router DOM `6.28.0` (`HashRouter`) |
| **Styling & UI** | CSS Custom Properties (`src/styles/tokens.css`), Responsive CSS (`src/styles/global.css`), custom inline SVG domain icons (`DomainIcons.tsx`), official responsive WebP/PNG brand assets (`AgamiLogo.tsx`) |
| **3D Graphics** | Three.js `0.187.0`, `@react-three/fiber` `8.17.10`, `@react-three/drei` `9.114.3` |
| **Browser APIs** | Web Speech API (`window.speechSynthesis` for read-aloud, `SpeechRecognition` / `webkitSpeechRecognition` for voice input) |
| **Data & State Persistence** | Client-side TypeScript data modules (`src/data/`), React Context (`AppContext`, `VoiceContext`), `localStorage` persistence (`agami_v3_celestial_state`) — *no backend server or database* |
| **Build & Tooling** | Vite `5.4.11`, `@vitejs/plugin-react` `4.3.4`, `tsc -b` |

---

## Project Structure

```text
.
├── index.html                  # Document shell, bilingual fonts, favicons & metadata
├── package.json                # Dependencies and npm scripts
├── tsconfig.json               # Strict TypeScript compiler configuration
├── vite.config.ts              # Vite build config (base: "./")
├── public/                     # Static favicons & app icons (symbol-only light/dark variants)
└── src/
    ├── main.tsx                # Application mount & global stylesheet imports
    ├── App.tsx                 # Top-level HashRouter routes & layout shell
    ├── assets/                 # Transparent light/dark WebP logo lockups & symbol marks
    ├── components/
    │   ├── accessibility/      # Reading comfort & accessibility controls popover/panel
    │   ├── account/            # Demo profile menu & avatar picker
    │   ├── ai/                 # AskChat, CareerMatcher (Career Counselor), SpeechCoach, SscHscExplorer (Academic Explorer)
    │   ├── common/             # ProgressBar, SearchBar, 2D SVG sculptural accents/fallbacks
    │   ├── explore/            # DomainGrid, LearningPathCard, LessonCard
    │   ├── help/               # Interactive 4-step GuidedTour overlay
    │   ├── home/               # HomeHero, SurrealSculptureScene (R3F), OceanBubblesLayer, HomeLearningPreview
    │   ├── icons/              # Centralized AgamiLogo, DomainIcons, Illustrations
    │   ├── layout/             # TopHeader (with mobile drawer), Footer, Sidebar, MobileNav, Section
    │   ├── learning/           # PracticeActivity & interactive QuizBlock
    │   └── voice/              # SpeechOutputBar (TTS) & VoiceInputButton (STT)
    ├── context/                # AppContext (state + localStorage sync) & VoiceContext
    ├── data/                   # Bilingual copy (i18n.ts), 6 domains, 8 lessons, paths, Ask/Career/Speech/Academic logic
    ├── hooks/                  # useVoice hook for browser speech recognition
    ├── pages/                  # Route pages: Home, Explore, LearningSpace, AskAgami, MyLearning, Guide, Profile, Info
    └── styles/                 # Design tokens (tokens.css) and full responsive styles (global.css)
```

---

## Getting Started

### 1. Prerequisites
- **Node.js** `18.0` or newer (includes `npm`)
- A modern WebGL-capable browser (Chrome, Edge, Firefox, or Safari) for the 3D hero scene; browsers without WebGL automatically fall back to a static SVG visual.

### 2. Clone the Repository
```bash
git clone https://github.com/ray-eed/agami.git
cd agami
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
No environment variables or API keys are currently required. All application state, lessons, and prototype guidance tools run entirely in the browser.

### 5. Run the Development Server
```bash
npm run dev
```
Open the local URL printed by Vite in your terminal (typically `http://localhost:5173/`).

### 6. Build for Production
```bash
npm run build
```
Type-checks with `tsc -b` and bundles the production static site into `dist/`. You can verify the production bundle locally using:
```bash
npm run preview
```

---

## Environment Variables

Agami currently operates strictly as a client-side static frontend application with **no required or optional environment variables** (`import.meta.env` keys are not used in source code). Future backend or AI service integrations should introduce a `.env.example` template once added.

---

## Available Scripts

Scripts defined in `package.json`:

| Command | Underlying Action | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `vite` | Starts the local Vite development server with HMR. |
| `npm run build` | `tsc -b && vite build` | Runs TypeScript project build checks and generates production assets in `dist/`. |
| `npm run preview` | `vite preview` | Serves the compiled `dist/` directory locally for verification. |

Standalone type-checking can also be run directly via:
```bash
npx tsc --noEmit
```
*(Note: ESLint, Prettier, and automated unit/E2E test scripts are not yet configured in `package.json`.)*

---

## Current Development Status

### Completed
- Responsive UI across desktop, tablet, and mobile viewports with a unified transparent-to-frosted glass navigation header and mobile slide-over drawer.
- Full bilingual (`bn-BD` / `en`) interface coverage across core pages, navigation, search, domains, flagship lessons, and user guide.
- Interactive 3D hero centerpiece rendered with React Three Fiber and Three.js, complete with pointer/scroll motion and WebGL fallback.
- Local progress tracking (`localStorage`), quiz checks, interactive 8-section lessons, reading accessibility panel, and light/dark theme modes.
- Official Agami visual identity integrated across light and dark navbars, mobile drawer, footer, and adaptive favicons.

### Prototype / Simulated Modules
- **Ask Agami**, **Career Counselor**, and **Speech Coach** are client-side rule-based interactive prototypes. They provide deterministic guidance, rubric feedback, and exploratory mappings locally in TypeScript and **do not connect to live AI models or external servers**.
- **Demo Profile & Guest Mode** persist locally in `localStorage`; there is no authentication backend or multi-device cloud sync.

### Known Limitations
- Web Speech API read-aloud (`speechSynthesis`) and dictation (`SpeechRecognition`) rely on voices and speech services provided by the user's browser/OS; Bengali voices may not be pre-installed on all devices.
- Root source/reference images (`*.png`, `*.webp` outside `src/assets/` and `public/`) remain ignored by `.gitignore`, while runtime brand assets in `src/assets/` and `public/` are explicitly allowed for Git & deployment builds.
- No automated lint or test suite is wired into `package.json` yet.

---

## Roadmap

The items below represent **planned / proposed** next steps and are not yet implemented:

- [ ] **Git hygiene & CI checks:** Add ESLint and automated test scripts cleanly alongside production builds.
- [ ] **Visual preview & live deployment:** Host a static production build (e.g., Vercel, Netlify, or GitHub Pages) and add verified light/dark desktop and mobile screenshots to this README.
- [ ] **Expanded lesson library:** Author additional 8-part bilingual lessons across civic rights, personal finance, digital literacy, and foundational academics.
- [ ] **Optional backend & account sync:** Introduce privacy-respecting cloud sync and opt-in user accounts if moving beyond the local browser prototype.
- [ ] **Optional supervised AI integration:** Connect Ask Agami or Speech Coach to an explicit backend API proxy with citations and rate limiting, replacing deterministic demo replies.
- [ ] **Explicit licensing:** Select and add an appropriate `LICENSE` file.

---

## Contributing

Contributions focused on bilingual clarity, accessibility, lesson content quality, and frontend reliability are welcome:

1. Fork the repository and create a topic branch (`git checkout -b feat/your-feature`).
2. Keep English (`en`) and বাংলা (`bn`) strings consistent whenever modifying user-facing copy.
3. Preserve reading accessibility controls (contrast, focus visibility, reduced motion, and scalable typography).
4. Verify your changes compile cleanly without type errors before opening a pull request:
   ```bash
   npx tsc --noEmit
   npm run build
   ```

---

## License

No `LICENSE` file is currently present in this repository. All rights remain unspecified until a formal open-source or custom license is added by the project author.

---

## Acknowledgements

- [React](https://react.dev/) & [React Router](https://reactrouter.com/) for UI architecture and routing
- [Vite](https://vite.dev/) & [TypeScript](https://www.typescriptlang.org/) for tooling and type safety
- [Three.js](https://threejs.org/), [React Three Fiber](https://r3f.docs.pmnd.rs/), and [Drei](https://github.com/pmndrs/drei) for the interactive 3D homepage ribbon composition
- [Google Fonts](https://fonts.google.com/) (*Barlow*, *Noto Sans Bengali*, and *Noto Serif Bengali*) loaded for English and Bangla typography
- W3C Web Speech API browser capabilities for optional local read-aloud and voice dictation
