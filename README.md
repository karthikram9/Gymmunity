# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Run locally

- Install dependencies (run in Command Prompt or the provided task to avoid PowerShell script restrictions):

```bash
npm install
```

- Start the Vite dev server:

```bash
npm run dev
```

Notes and troubleshooting (Windows):

- If you saw a PowerShell error like "npm.ps1 cannot be loaded because running scripts is disabled on this system", either:
	- Run the commands in Command Prompt (cmd.exe) instead of PowerShell, or
	- Fix PowerShell for your user by running PowerShell as Administrator or in an elevated prompt and executing:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
```

- VS Code helper: use the Run Tasks command (Terminal → Run Task...) and run `npm: install` then `npm: dev` (these tasks use `cmd.exe` to avoid the PowerShell policy issue). You can also press F5 to use the debug configuration that launches your browser against `http://localhost:5173`.
