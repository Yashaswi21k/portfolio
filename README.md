# Cyberpunk Observability Portfolio

## Run In VS Code

Open this folder in VS Code:

```text
D:\yasha\portfolio
```

Then run:

```powershell
npm.cmd install
npm.cmd run dev -- --port 5173
```

Open:

```text
http://127.0.0.1:5173
```

## Important

Do not use the VS Code Live Server extension on the root `index.html`.

This is a React + Vite + TypeScript + Three.js app. Live Server only serves static files and cannot compile `src/main.tsx`, React JSX, TypeScript, npm imports, Three.js, or GSAP. Use Vite with `npm.cmd run dev`.

If you want a static build, run:

```powershell
npm.cmd run build
```

Then serve the generated `dist` folder with any static server.

## If VS Code Says npm.cmd Is Not Recognized

Run:

```powershell
.\run-dev.bat
```

Or double-click `run-dev.bat`.

To permanently add Node/npm to your user PATH, double-click `fix-vscode-node-path.bat`, then close and reopen VS Code.
