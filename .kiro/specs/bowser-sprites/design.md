# Design Document: Bowser Sprites

## Overview

This design document outlines the architecture and implementation for Bowser's sprite system in Super Bowser World. The system will manage sprite sheet loading, animation definitions, state-based animation transitions, and integration with the Phaser 3 game engine.

The sprite system will support 8 distinct animation states: idle, walk, run, crouch, jump (rise/fall), attack, fire breath, and hit. Each animation will be configurable with independent frame rates and will integrate with the game's input and physics systems.

## Architecture

The Bowser sprite system follows a component-based architecture that separates concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                      Game Scene                              │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                 BowserSprite                         │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │    │
│  │  │ Phaser      │  │ Animation   │  │ State       │  │    │
│  │  │ Sprite      │  │ Controller  │  │ Machine     │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  │    │
│  └─────────────────────────────────────────────────────┘    │
│                              │                               │
│  ┌───────────────────────────┴───────────────────────────┐  │
│  │              Animation Configuration                   │  │
│  │  (frame indices, frame rates, loop settings)          │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Key Design Decisions

1. **Phaser's Built-in Animation System**: Leverage Phaser 3's native animation manager for frame sequencing and playback
2. **State Machine Pattern**: Use a simple state machine to manage animation transitions based on player input and game events
3. **Configuration-Driven**: Animation definitions stored in a configuration object for easy tuning
4. **Sprite Flipping**: Use Phaser's `flipX` property for directional facing rather than duplicate sprites

## Components and Interfaces

### BowserAnimationConfig

Configuration interface for defining animation parameters:

```typescript
interface BowserAnimationConfig {
  key: string;           // Animation identifier (e.g., 'bowser-idle')
  frames: number[];      // Frame indices from sprite sheet
  frameRate: number;     // Frames per second (default: 10)
  repeat: number;        // -1 for loop, 0 for once, n for n times
}

interface BowserSpriteConfig {
  spriteSheetKey: string;    // Asset key for the sprite sheet
  frameWidth: number;        // Width of each frame in pixels
  frameHeight: number;       // Height of each frame in pixels
  animations: BowserAnimationConfig[];
}
```

### BowserState Enum

Enumeration of all possible character states:

```typescript
enum BowserState {
  IDLE = 'idle',
  WALK = 'walk',
  RUN = 'run',
  CROUCH = 'crouch',
  JUMP_RISE = 'jump-rise',
  JUMP_FALL = 'jump-fall',
  ATTACK = 'attack',
  FIRE_BREATH = 'fire-breath',
  HIT = 'hit'
}
```

### BowserSprite Class

Main class managing the Bowser character sprite:

```typescript
class BowserSprite {
  private sprite: Phaser.GameObjects.Sprite;
  private currentState: BowserState;
  private scene: Phaser.Scene;
  
  constructor(scene: Phaser.Scene, x: number, y: number);
  
  // State management
  setState(state: BowserState): void;
  getState(): BowserState;
  
  // Direction
  setFacingDirection(direction: 'left' | 'right'): void;
  
  // Animation control
  playAnimation(key: string, ignoreIfPlaying?: boolean): void;
  
  // Damage handling
  takeDamage(): void;
  
  // Update loop
  update(input: InputState, isGrounded: boolean): void;
}
```

### InputState Interface

Interface for passing input state to the sprite system:

```typescript
interface InputState {
  left: boolean;
  right: boolean;
  down: boolean;
  jump: boolean;
  attack: boolean;
  fireBreath: boolean;
  run: boolean;
}
```

## Data Models

### Sprite Sheet Layout

The Bowser sprite sheet will be organized in a grid format:

| Row | Animation | Frames | Notes |
|-----|-----------|--------|-------|
| 0 | Idle | 0-3 | 4 frames, looping |
| 1 | Walk | 4-9 | 6 frames, looping |
| 2 | Run | 10-15 | 6 frames, looping |
| 3 | Crouch | 16-17 | 2 frames (transition + hold) |
| 4 | Jump | 18-19 | 2 frames (rise + fall) |
| 5 | Attack | 20-24 | 5 frames, play once |
| 6 | Fire Breath | 25-31 | 7 frames (2 windup + 5 active) |
| 7 | Hit | 32-34 | 3 frames, play once |

### Animation Configuration Data

```typescript
const BOWSER_ANIMATIONS: BowserAnimationConfig[] = [
  { key: 'bowser-idle', frames: [0, 1, 2, 3], frameRate: 8, repeat: -1 },
  { key: 'bowser-walk', frames: [4, 5, 6, 7, 8, 9], frameRate: 10, repeat: -1 },
  { key: 'bowser-run', frames: [10, 11, 12, 13, 14, 15], frameRate: 14, repeat: -1 },
  { key: 'bowser-crouch', frames: [16, 17], frameRate: 10, repeat: 0 },
  { key: 'bowser-jump-rise', frames: [18], frameRate: 10, repeat: 0 },
  { key: 'bowser-jump-fall', frames: [19], frameRate: 10, repeat: 0 },
  { key: 'bowser-attack', frames: [20, 21, 22, 23, 24], frameRate: 12, repeat: 0 },
  { key: 'bowser-fire-breath', frames: [25, 26, 27, 28, 29, 30, 31], frameRate: 10, repeat: 0 },
  { key: 'bowser-hit', frames: [32, 33, 34], frameRate: 10, repeat: 0 }
];
```

### State Transition Rules

```
┌─────────┐
│  IDLE   │◄────────────────────────────────────┐
└────┬────┘                                      │
     │ movement input                            │ no input
     ▼                                           │
┌─────────┐  run modifier   ┌─────────┐         │
│  WALK   │────────────────►│   RUN   │─────────┤
└────┬────┘◄────────────────└─────────┘         │
     │                                           │
     │ down input                                │
     ▼                                           │
┌─────────┐                                      │
│ CROUCH  │──────────────────────────────────────┤
└─────────┘                                      │
                                                 │
┌─────────┐  descending     ┌─────────┐  land   │
│JUMP_RISE│────────────────►│JUMP_FALL│─────────┘
└─────────┘                 └─────────┘

┌─────────┐  complete       ┌─────────┐
│ ATTACK  │────────────────►│  IDLE   │ (or previous state)
└─────────┘                 └─────────┘

┌─────────┐  complete       ┌─────────┐
│FIRE_BRTH│────────────────►│  IDLE   │ (or previous state)
└─────────┘                 └─────────┘

┌─────────┐  complete       ┌─────────┐
│   HIT   │────────────────►│  IDLE   │ (or previous state)
└─────────┘                 └─────────┘
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: No Input Results in Idle State

*For any* sprite state and input state where no movement, attack, or special inputs are active, calling update SHALL result in the sprite transitioning to the idle state.

**Validates: Requirements 1.1, 2.4, 3.4, 4.3**

### Property 2: Sprite Direction Matches Movement Input

*For any* input state with horizontal movement, the sprite's flipX property SHALL be true when moving left and false when moving right, regardless of whether walking or running.

**Validates: Requirements 2.2, 2.3, 3.2**

### Property 3: Walk State on Horizontal Movement Without Run

*For any* input state with left or right movement active and run modifier inactive, the sprite SHALL be in the walk state.

**Validates: Requirements 2.1**

### Property 4: Run State on Horizontal Movement With Run Modifier

*For any* input state with left or right movement active and run modifier active, the sprite SHALL be in the run state.

**Validates: Requirements 3.1**

### Property 5: Run to Walk Transition on Run Release

*For any* sprite in run state, when the run modifier is released while horizontal movement remains active, the sprite SHALL transition to walk state.

**Validates: Requirements 3.3**

### Property 6: Crouch State on Down Input

*For any* input state with down input active (and character grounded), the sprite SHALL be in the crouch state.

**Validates: Requirements 4.1, 4.2**

### Property 7: Jump Rise State on Jump Input

*For any* grounded sprite receiving jump input, the sprite SHALL transition to jump-rise state.

**Validates: Requirements 5.1**

### Property 8: Jump Fall State When Descending

*For any* airborne sprite that is descending (negative vertical velocity), the sprite SHALL be in jump-fall state.

**Validates: Requirements 5.2**

### Property 9: Landing Transition Based on Input

*For any* airborne sprite that becomes grounded, the sprite SHALL transition to idle, walk, or run state based on current input state.

**Validates: Requirements 5.3**

### Property 10: Priority Animation Non-Interruption

*For any* sprite in attack, fire-breath, or hit state, movement input SHALL NOT cause a state transition until the animation completes.

**Validates: Requirements 6.3, 7.4**

### Property 11: Priority Animation Completion Transition

*For any* sprite completing an attack, fire-breath, or hit animation, the sprite SHALL transition to the appropriate state based on current input.

**Validates: Requirements 6.2, 7.3, 8.3**

### Property 12: Attack Input Triggers Attack State

*For any* sprite not in a priority animation state, attack input SHALL trigger the attack state.

**Validates: Requirements 6.1**

### Property 13: Fire Breath Input Triggers Fire Breath State

*For any* sprite not in a priority animation state, fire breath input SHALL trigger the fire-breath state.

**Validates: Requirements 7.1**

### Property 14: Damage Triggers Hit State with Flash

*For any* sprite receiving damage, the sprite SHALL transition to hit state and apply a flashing visual effect.

**Validates: Requirements 8.1, 8.2**

### Property 15: Animation Config Frame Validity

*For any* animation configuration, all frame indices SHALL be non-negative integers within the valid range of the sprite sheet.

**Validates: Requirements 9.2, 9.3**

### Property 16: Default Frame Rate

*For any* animation configuration without an explicit frame rate, the system SHALL use 10 frames per second as the default.

**Validates: Requirements 10.3**

## Error Handling

### Invalid Sprite Sheet

If the sprite sheet fails to load:
- Log an error message with the asset key
- Display a placeholder sprite (colored rectangle)
- Prevent game crash by gracefully degrading

### Invalid Animation Frame

If an animation references an invalid frame index:
- Log a warning during animation creation
- Skip the invalid frame
- Continue with valid frames if any exist

### State Transition Errors

If an invalid state transition is attempted:
- Log a warning with current and attempted states
- Remain in current state
- Continue normal operation

### Missing Animation

If a requested animation doesn't exist:
- Log a warning with the animation key
- Fall back to idle animation
- Continue normal operation

## Testing Strategy

### Property-Based Testing Library

This project will use **fast-check** for property-based testing, which integrates well with the existing Vitest setup.

### Unit Tests

Unit tests will cover:
- Animation configuration validation
- State machine transitions
- Sprite flipping logic
- Default value handling

### Property-Based Tests

Each correctness property will be implemented as a property-based test:

1. **State Transition Properties (1-9, 11)**: Generate random input states and verify correct state transitions
2. **Direction Property (2)**: Generate random horizontal inputs and verify flipX matches direction
3. **Priority Animation Property (10)**: Generate random movement inputs during priority states and verify no interruption
4. **Attack/Fire Breath Properties (12-13)**: Generate random non-priority states and verify attack/fire breath triggers correctly
5. **Damage Property (14)**: Generate random states and verify damage always triggers hit state
6. **Config Validation Properties (15-16)**: Generate random animation configs and verify validation/defaults

### Test Annotations

All property-based tests will be annotated with:
```typescript
// **Feature: bowser-sprites, Property {N}: {property_text}**
// **Validates: Requirements X.Y**
```

### Test Configuration

Property-based tests will run with a minimum of 100 iterations to ensure adequate coverage of the input space.

```typescript
// vitest.config.ts addition
fc.configureGlobal({ numRuns: 100 });
```
