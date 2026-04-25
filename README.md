# CAD Coach

A step-by-step build companion for Tinkercad. Walks you through making real, 3D-printable objects one tiny step at a time. Think Duolingo but for CAD.

No backend. No accounts. Runs entirely in your browser. Progress saved to localStorage.

---

## Running the app

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser. Keep Tinkercad open in another tab.

To build for production:

```bash
npm run build
```

The `dist/` folder is a static site — deploy it anywhere (Vercel, Netlify, GitHub Pages, etc.).

---

## How to add a new project

Drop a JSON file into `src/projects/`. The app auto-loads every `.json` file in that folder at startup — no imports or registration needed.

**Example: `src/projects/my-project.json`**

```json
{
  "id": "my-project",
  "title": "My Cool Thing",
  "description": "a one-sentence pitch for the project card.",
  "difficulty": 2,
  "estimatedMinutes": 15,
  "skillsLearned": ["box tool", "hole tool", "grouping"],
  "steps": [
    {
      "title": "Open a new design",
      "instruction": "In Tinkercad, click the orange 'Create new design' button. You should see a gray grid workplane.",
      "hint": "Look for the big orange button on the Tinkercad dashboard."
    },
    {
      "title": "Drag a Box onto the workplane",
      "instruction": "Find the red Box in the right shape panel. Drag it onto the gray grid.",
      "hint": "The Box is the first shape in the panel on the right — red cube icon."
    }
  ]
}
```

### Project schema

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | ✓ | Unique slug. Used as the key in localStorage progress. Never change it once users have played. |
| `title` | `string` | ✓ | Shown on the project card and step view header. |
| `description` | `string` | ✓ | One sentence. Shown under the title on the project card. |
| `difficulty` | `1\|2\|3\|4\|5` | ✓ | Shown as dots on the card. 1 = beginner, 5 = expert. |
| `estimatedMinutes` | `number` | ✓ | Shown as "~N min" on the card. Be honest. |
| `thumbnail` | `string` | — | Path to an image (e.g. `"/thumbnails/keychain.png"`). If omitted, shows a placeholder. |
| `skillsLearned` | `string[]` | ✓ | Short skill names, e.g. `["box tool", "hole tool"]`. |
| `requiresCompletion` | `string[]` | — | Array of project `id`s that must be completed before this one unlocks. |
| `steps` | `Step[]` | ✓ | The actual step-by-step instructions. |

### Step schema

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | `string` | ✓ | Short action name shown as the step heading. |
| `instruction` | `string` | ✓ | The main instruction text. 1–3 sentences max. Be concrete — reference actual Tinkercad UI elements. |
| `hint` | `string` | — | Shown when the user clicks "Show me". Revealed on demand. |
| `image` | `string` | — | Path to an image/GIF shown in the step card. |

### Tips for writing good steps

- Each step = one action. If it takes 4 clicks in Tinkercad, write 4 steps.
- Reference the actual UI: "right shape panel", "top toolbar", "dimension panel at bottom right", "inspector on the right".
- Good: `"In the right shape panel, find the red Box. Drag it onto the gray grid."`
- Bad: `"Create a box primitive in your workspace."`
- Keep instructions under 3 sentences. If you need more, split into two steps.
- The hint should give away the answer — it's for people who are stuck, not a tease.

---

## Project files

```
src/
  types.ts          — TypeScript types (Project, Step, ProjectProgress)
  store.ts          — Zustand store with localStorage persistence
  projects/
    loader.ts       — auto-loads all *.json files in this folder
    keychain.json
    cable-clip.json
    phone-stand.json
    hex-coaster.json
    luggage-tag.json
  components/
    HomeView.tsx    — project picker grid
    ProjectCard.tsx — individual project card
    StepView.tsx    — step-by-step view with Done/Hint/Skip
    WinView.tsx     — completion screen
    TutorialView.tsx — first-launch onboarding (5 slides)
  App.tsx           — view router (state-driven, no router lib)
  main.tsx
  index.css
```
