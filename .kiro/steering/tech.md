# Technology Stack

## Core Technologies

- **Phaser 3.90.0**: Game engine for 2D browser games
- **React 19.0.0**: UI framework with hooks and modern patterns
- **TypeScript 5.7.2**: Type-safe JavaScript with strict configuration
- **Vite 6.3.1**: Fast build tool and development server

## Build System

**Vite** is used for bundling with separate configurations:
- `vite/config.dev.mjs`: Development server on port 8080
- `vite/config.prod.mjs`: Production builds with optimization

## Development Tools

- **ESLint**: Code linting with TypeScript and React rules
- **Terser**: JavaScript minification for production
- **Hot Module Replacement**: Instant code updates during development

## Common Commands

```bash
# Install dependencies
npm install

# Development server (with analytics)
npm run dev

# Development server (no analytics)
npm run dev-nolog

# Production build (with analytics)
npm run build

# Production build (no analytics)
npm run build-nolog
```

## TypeScript Configuration

- **Target**: ES2020 with modern browser support
- **JSX**: React JSX transform
- **Strict Mode**: Enabled with additional linting rules
- **Module Resolution**: Bundler mode for Vite compatibility

## Code Quality

- ESLint extends recommended TypeScript and React rules
- React Refresh plugin for fast development
- Strict TypeScript with unused variable detection
- React Hooks linting for proper hook usage