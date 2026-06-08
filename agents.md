# Agents Guide

## Project
Cyberpunk Observability Portfolio for Yashaswi.

This is a React + Vite portfolio website with a Three.js/WebGL city, GSAP ScrollTrigger fly-throughs, cyberpunk HUD panels, autonomous monitoring concepts, AI agent storytelling, project case studies, and an MNC-ready data analyst skills roadmap.

## Run
```powershell
npm.cmd install
npm.cmd run dev -- --port 5173
```

Open `http://127.0.0.1:5173`.

## Build And Verify
```powershell
npx.cmd tsc --noEmit
npm.cmd run build
node work\verify-visual.mjs
```

The verifier starts Vite if needed, checks desktop and mobile viewports, confirms the WebGL canvas is nonblank, validates key content sections, and saves evidence under `outputs/verification`.

## Important Files
- `src/App.tsx`: main portfolio layout and HUD interface.
- `src/components/CyberCity.tsx`: Three.js city, service nodes, data packets, drones, raycast interactions, and camera transitions.
- `src/data/profile.ts`: editable profile, projects, skills, alerts, agents, operations, and roadmap content.
- `src/styles.css`: cyberpunk visual system, responsive layout, HUD panels, and mobile tuning.
- `work/verify-visual.mjs`: Playwright visual verification.

## Editing Notes
- Keep the site personal to Yashaswi, not a generic SaaS landing page.
- Preserve the dark command-center identity with red highlights and cyan system-status accents.
- Keep the 3D city full-bleed and alive; avoid replacing it with a static hero.
- Add new portfolio content through `src/data/profile.ts` when possible.
- After visual or layout changes, run the visual verifier and inspect generated screenshots.
