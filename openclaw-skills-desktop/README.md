# OpenClaw Skills Manager — Desktop App

A standalone Electron desktop application for browsing, searching, and installing OpenClaw skills with one click. Directly connected to your local OpenClaw Gateway.

## Features

- Browse skills organized by category (ML, CV, NLP, Data, AI Agent, etc.)
- One-click install via ClawHub CLI
- Real-time connection to local OpenClaw Gateway (`ws://127.0.0.1:18789`)
- View installed skills with status indicators
- Search and filter across all categories
- Cross-platform: Windows, macOS, Linux

## Quick Start

```bash
npm install
npm start
```

## Build

```bash
# Windows
npm run build:win

# macOS
npm run build:mac

# Linux
npm run build:linux
```

## Requirements

- [Node.js](https://nodejs.org/) >= 18
- [OpenClaw](https://www.clawhub.com/) installed and running
- ClawHub CLI (`npx clawhub@latest`)

## Architecture

| File | Description |
|------|-------------|
| `main.js` | Electron main process — Gateway WebSocket connection, skill install IPC |
| `preload.js` | Context bridge — secure API exposed to renderer |
| `index.html` | Full UI — sidebar, search, skill cards, install buttons |

## License

MIT
