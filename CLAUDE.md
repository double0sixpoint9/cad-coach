# CAD Coach — Claude Instructions

## What this project is

A single-page web app that walks users through making 3D-printable objects in Tinkercad, step by step. It does NOT do any CAD itself — it only shows instructions and tracks progress. The user does the actual work in Tinkercad in another tab.

## Tech stack

- React + TypeScript + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite` plugin — no `tailwind.config.js` needed)
- Zustand for state (with `persist` middleware to localStorage)
- No router, no backend, no accounts

## Project structure

```
src/
  types.ts             — Project, Step, ProjectProgress types
  store.ts             — Zustand store (all app state lives here)
  projects/
    loader.ts          — auto-loads all *.json in this folder via import.meta.glob
    *.json             — one file per project
  components/
    HomeView.tsx       — project picker grid
    ProjectCard.tsx    — single card in the grid
    StepView.tsx       — active step view (Done / Show me / Skip)
    WinView.tsx        — project completion screen
    TutorialView.tsx   — first-launch onboarding (5 slides, shown once)
  App.tsx              — view switcher (state-driven, no router)
  main.tsx
  index.css            — Tailwind import + base body styles only
```

## How to add a project

Drop a `.json` file in `src/projects/`. It's auto-loaded — no imports or registration needed. Match this schema exactly:

```typescript
type Project = {
  id: string;                    // unique slug, never change after users have progress
  title: string;
  description: string;           // one sentence for the project card
  difficulty: 1 | 2 | 3 | 4 | 5;
  estimatedMinutes: number;
  thumbnail?: string;            // path to image or omit for placeholder
  skillsLearned: string[];
  requiresCompletion?: string[]; // project ids that must be done first
  steps: Step[];
};

type Step = {
  title: string;
  instruction: string;           // 1-3 sentences, reference actual Tinkercad UI
  hint?: string;                 // revealed when user clicks "Show me"
  image?: string;
};
```

## Step writing rules

- One action per step. If something takes 4 clicks, write 4 steps.
- Reference actual Tinkercad UI elements: "right shape panel", "top toolbar", "dimension panel at bottom right", "inspector on the right", "workplane".
- Good: `"In the right shape panel, find the red Box. Drag it onto the gray grid."`
- Bad: `"Create a box primitive in your workspace."`
- Hints should give away the answer — they're for people who are stuck.

## Voice / tone

Funny, casual, terminally-online energy. Lowercase is fine. One joke per screen max. Never condescending.

- "okay so first we gotta open tinkercad. wild concept i know"
- "step complete. we are SO back"
- "you made a thing!! download that STL and go print it u legend"

## State shape (Zustand store)

```typescript
{
  tutorialCompleted: boolean;
  progress: Record<projectId, {
    currentStep: number;
    completed: boolean;
    skippedSteps: number[];
    startedAt: number;       // Date.now()
    completedAt?: number;
  }>;
  streak: { count: number; lastActiveDate: string }; // date as YYYY-MM-DD
  totalCompleted: number;
}
```

Persisted to localStorage under key `cad-coach-store`. Never change this key — it breaks existing user progress.

## Design rules

- Dark mode only. Background `#0f1115`, cards `#1a1d24`.
- Primary accent: purple (`#a855f7` / Tailwind `purple-500/600`).
- Buttons minimum 48px tall (`min-h-[52px]` used throughout).
- No animations except 200ms transitions on hover/color changes.
- No confetti, no sound, no heavy motion.

## Commands

```bash
npm run dev      # dev server at localhost:5173
npm run build    # production build to dist/
npm run preview  # preview production build locally
```

## Deployment

`dist/` is a static site. Deploy to Vercel, Netlify, or GitHub Pages with no server config needed.
