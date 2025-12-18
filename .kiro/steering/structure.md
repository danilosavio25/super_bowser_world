# Project Structure

## Root Level

- `index.html`: Main HTML entry point containing the game container
- `package.json`: Dependencies and npm scripts
- `tsconfig.json`: TypeScript configuration with strict settings
- `log.js`: Optional analytics logging (can be removed)

## Source Organization

### `/src` - Main Application Code
- `main.tsx`: React application entry point
- `App.tsx`: Main React component
- `PhaserGame.tsx`: **Critical bridge component** between React and Phaser
- `vite-env.d.ts`: TypeScript environment declarations

### `/src/game` - Phaser Game Code
- `main.ts`: Phaser game configuration and initialization
- `EventBus.ts`: **Event communication system** between React and Phaser
- `/scenes/`: Individual Phaser game scenes
  - `Boot.ts`: Initial loading scene
  - `Preloader.ts`: Asset loading scene
  - `MainMenu.ts`: Main menu scene
  - `Game.ts`: Core gameplay scene
  - `GameOver.ts`: Game over scene

### `/public` - Static Assets
- `style.css`: Basic page styling
- `/assets/`: Game assets (images, sounds, etc.)
- `favicon.png`: Site icon

### `/vite` - Build Configuration
- `config.dev.mjs`: Development server configuration
- `config.prod.mjs`: Production build configuration

## Architecture Patterns

### React-Phaser Bridge Pattern
- `PhaserGame.tsx` uses `forwardRef` to expose game instance
- `EventBus.ts` enables bidirectional communication
- Scenes emit `'current-scene-ready'` event when initialized

### Asset Loading Strategy
- **Bundled assets**: Import via ES modules for small files
- **Static assets**: Place in `/public/assets/` for larger files
- Vite automatically handles asset optimization

### Scene Management
- All scenes must emit `'current-scene-ready'` via EventBus
- Scene references available through PhaserGame component
- Use EventBus for React ↔ Phaser communication

## File Naming Conventions
- React components: PascalCase (`.tsx`)
- Phaser scenes: PascalCase (`.ts`)
- Utilities: camelCase (`.ts`)
- Assets: lowercase with hyphens