# Super Bowser World

A 2D platformer game built with Phaser 3, React, and TypeScript that reimagines the classic Mushroom Kingdom in an alternative reality.

## The Story

In this twisted dimension, the roles have reversed: **Mario has become the villain**, invading Bowser's Kingdom with his army of corrupted minions. What was once a peaceful realm ruled by Bowser has fallen under Mario's tyrannical conquest, and now **Bowser must fight to reclaim his homeland**.

Players take control of Bowser as he navigates treacherous levels across his invaded kingdom, rescuing his loyal Koopa Troopa friends from Mario's prisons, and confronting the plumber's corrupted forces.

## Tech Stack

- **Phaser 3.90.0** - Game engine
- **React 19** - UI framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool

## Getting Started

### Requirements

[Node.js](https://nodejs.org) is required to install dependencies and run scripts.

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The game will be available at `http://localhost:8080`.

### Production Build

```bash
npm run build
```

The production build will be in the `dist` folder.

## Project Structure

```
├── public/
│   └── assets/          # Game assets (sprites, images, sounds)
├── src/
│   ├── game/
│   │   ├── scenes/      # Phaser game scenes
│   │   ├── sprites/     # Game sprite classes
│   │   ├── EventBus.ts  # React-Phaser communication
│   │   └── main.ts      # Phaser game configuration
│   ├── App.tsx          # Main React component
│   ├── PhaserGame.tsx   # React-Phaser bridge
│   └── main.tsx         # Application entry point
└── index.html           # HTML entry point
```

## License

MIT
