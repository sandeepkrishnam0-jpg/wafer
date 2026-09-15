# Install Wafer locally

Wafer is a browser Verilog SoC lab. You do not need Icarus, Yosys, GTKWave, or any native HDL toolchain.

## Requirements

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) **22 or newer** (includes `npm`)

Check:

```bash
node -v   # v22.x or later
npm -v
git --version
```

## 1. Clone

The repo is currently **private**, so GitHub must already be authenticated (browser login, SSH key, or `gh auth login`).

HTTPS:

```bash
git clone https://github.com/sandeepkrishnam0-jpg/wafer.git
cd wafer
```

SSH:

```bash
git clone git@github.com:sandeepkrishnam0-jpg/wafer.git
cd wafer
```

## 2. Install dependencies

```bash
npm install
```

This installs React, Vite, TanStack Start, and the rest of the app. The simulator itself is TypeScript in `src/lib/verilog/` — no extra packages.

## 3. Run the lab

```bash
npm run dev
```

Open the URL Vite prints (default `http://localhost:8080`).

You should see the PicoSoC lab: UART `HELLO`, die view, waveforms. Switch labs from the header, edit RTL, press **Elaborate** (or Ctrl/⌘+Enter), then **Step** / **Run**.

Stop with Ctrl+C.

## 4. Verify (optional)

```bash
npm test          # parser, PicoSoC HELLO, Wishbone, UART, ALU, blinker, XSS escape, repeat cap
npm run typecheck
```

## 5. Production build (optional)

```bash
npm run build
npm run preview
```

`preview` serves the built app the same way as `dev`.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install Node packages |
| `npm run dev` | Live lab |
| `npm test` | Simulator + scaffold tests |
| `npm run typecheck` | TypeScript |
| `npm run build` | Production bundle |
| `npm run preview` | Serve the production bundle |
| `npm run lint` | ESLint |

## Troubleshooting

**`node: command not found` or old Node**  
Install Node 22+ from [nodejs.org](https://nodejs.org/) or `nvm install 22`.

**Clone fails with 404 / authentication**  
The repo is private. Sign in to GitHub, or run `gh auth login`, then clone again.

**`npm install` fails**  
Delete `node_modules` and retry: `rm -rf node_modules && npm install`. Use Node 22, not 18/20.

**Blank page after `npm run dev`**  
Hard-refresh the tab. Confirm the terminal has no compile error. `npm test` should still pass.

**Port 8080 already in use**  
Stop the other process, or change the port in `package.json` (`vite dev --port …`).

**Want Icarus / Yosys instead**  
This app is a *browser* event-driven subset. It does not call `iverilog` or `yosys`. Use those tools separately if you need full IEEE Verilog.

## License

MIT — see [LICENSE](LICENSE).
