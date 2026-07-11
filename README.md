# Hackaton Frontend

Minimal React + TypeScript scaffold for the hackathon. Expand on day-of.

## Stack

- React 19 + Vite + TypeScript
- MUI + CustomMui wrappers
- SCSS (`src/assets/styles/main.scss`)
- Redux (`systemModule` starter)
- `http.service` for API calls
- i18next — colocated `locals/eng` + `locals/heb` per component
- Prettier (repo `.prettierrc.json`)

## Quick start

```bash
npm install
npm run dev
```

Copy to work PC with `.cursor/skills` and `.cursor/rules` intact. Connect GitLab / Figma / Jira MCPs there.

## Day-of workflow

1. Say **start** in Cursor → grill-me → write-a-prd → prd-to-plan
2. Implement vertical slices from `./plans/`
3. Conventions + senior-ux + testing skills apply automatically

## Structure

```
src/
  components/     # multi-consumer feature UI and custom hooks
  CustomMui/      # reusable MUI wrappers
  pages/          # routes (nest single-consumer children here)
  services/       # HTTP + domain logic
  store/          # Redux
  types/
  hooks/
  assets/styles/
```

Single-consumer components live under their parent folder. Promote to `components/` / `CustomMui/` only when a second consumer appears.

Translations live under each component:

```
<Name>/locals/eng.json
<Name>/locals/heb.json
```

Feature cmps / pages export via `withSuspense` (`isSuspense`, `fallback`, `fallbackSize` optional from parent).
## Env

Optional: `VITE_API_URL` (default `//localhost:3030/api/` in dev).
