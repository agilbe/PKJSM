# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

PKJSM is a Pokemon save file editor built with TypeScript and React. It runs in both Electron (desktop) and web browsers.

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **State Management**: Zustand
- **Build Tool**: Vite
- **Desktop Runtime**: Electron
- **Styling**: CSS (VSCode-like dark theme)

## Architecture

### Directory Structure

```
src/
├── components/        # React components
│   ├── Header.tsx    # App header with save/close actions
│   ├── FileUpload.tsx # File upload handler
│   └── SaveOverview.tsx # Save file metadata display
├── store/            # Global state management
│   └── appStore.ts   # Zustand store for app state
├── types/            # TypeScript type definitions
│   └── save.ts       # Save file types
├── utils/            # Utility functions
│   ├── platform.ts   # Platform abstraction (Electron/Web)
│   └── saveParser.ts # Save file parsing logic
├── App.tsx           # Main app component
├── App.css          # Global styles
└── main.tsx         # React entry point

electron/
├── main.ts          # Electron main process
└── preload.ts       # Electron preload script (IPC bridge)
```

### Key Patterns

1. **Platform Abstraction**: The `utils/platform.ts` module provides a unified API for file operations that works in both Electron and browser environments.

2. **Global State**: Zustand store manages:
   - Loaded save file data
   - UI state (active tab, dirty flag)
   - File metadata

3. **Type Safety**: All save file structures are strictly typed in `types/save.ts`.

## Development Commands

```bash
# Install dependencies
npm install

# Run in browser (development)
npm run dev

# Run in Electron (development)
npm run electron:dev

# Build for web
npm run build

# Build Electron app
npm run electron:build

# Type check
npm run type-check
```

## Next Steps

The save file parser (`src/utils/saveParser.ts`) is currently a placeholder. Implement actual parsing logic based on the specific Pokemon game formats you want to support.

Each game has a different save file structure, so you'll need to:
1. Research the binary format for each game
2. Implement parsers for reading/writing save data
3. Add game-specific editor components
