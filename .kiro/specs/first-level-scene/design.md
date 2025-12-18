# Design Document: First Level Scene

## Overview

This feature implements the first playable level (Scene 1) in Super Bowser World. When the player clicks "Start" from the main menu, they transition to a gameplay scene featuring the custom scene-1-bg.png background with a fully controllable Bowser character. The implementation builds upon the existing BowserSprite system and Phaser scene architecture to create an engaging platformer experience.

The design focuses on:
- Loading and displaying the scene-1-bg.png background asset
- Positioning Bowser at an appropriate starting location
- Implementing keyboard-based player controls for movement and jumping
- Ensuring smooth scene transitions from MainMenu to Game scene
- Maintaining the existing EventBus communication pattern

## Architecture

### Scene Flow
```
MainMenu (Start button clicked)
    ↓
Game Scene (Scene 1)
    - Load scene-1-bg.png background
    - Spawn Bowser at starting position
    - Enable player input
    - Update loop processes input → BowserSprite
```

### Component Interaction
```
Game Scene
    ├── Background Image (scene-1-bg.png)
    ├── BowserSprite (player character)
    │   ├── Sprite rendering
    │   ├── Animation state machine
    │   └── Input processing
    └── Input System (Phaser keyboard)
        ├── Arrow keys (movement)
        ├── Spacebar (jump)
        └── Additional keys (attack, fire breath)
```

### Key Design Decisions

1. **Reuse Existing BowserSprite**: The BowserSprite class already implements animation state management and input handling. We will leverage this existing implementation rather than creating new movement logic.

2. **Asset Loading in Preloader**: The scene-1-bg.png asset will be loaded in the Preloader scene alongside other game assets, ensuring it's cached before the Game scene starts.

3. **No Physics Engine Initially**: The current implementation uses a simple `isGrounded` flag. For Scene 1, we'll maintain this approach for simplicity, with the understanding that a full physics system (Arcade or Matter.js) can be added later.

4. **Coordinate System**: Phaser uses a top-left origin (0,0) coordinate system. The game canvas is 1024x768 pixels based on the main.ts configuration.

## Components and Interfaces

### Modified Components

#### Preloader Scene
**Responsibility**: Load the scene-1-bg.png asset

**Changes**:
- Add `this.load.image('scene-1-bg', 'scene-1-bg.png')` to the preload() method

#### Game Scene
**Responsibility**: Manage Scene 1 gameplay, background rendering, and player control

**Current State**: 
- Has placeholder background and text
- Already instantiates BowserSprite
- Already has input handling setup
- Already calls EventBus.emit('current-scene-ready')

**Changes**:
- Replace placeholder background with scene-1-bg.png
- Remove placeholder text
- Adjust Bowser spawn position to match scene-1-bg layout
- Ensure camera background color complements the scene

**Key Methods**:
```typescript
create(): void
  - Load scene-1-bg.png as background
  - Position background to fill game area
  - Create BowserSprite at starting position (e.g., x: 200, y: 600)
  - Set up keyboard input (already implemented)
  - Emit 'current-scene-ready' event (already implemented)

update(): void
  - Build InputState from keyboard (already implemented)
  - Call bowserSprite.update(inputState, isGrounded) (already implemented)
  - For now, isGrounded = true (physics to be added later)
```

#### MainMenu Scene
**Responsibility**: Transition to Game scene when Start is clicked

**Current State**: Already implements `changeScene()` method that calls `this.scene.start('Game')`

**Changes**: None required - already functional

### Unchanged Components

#### BowserSprite
- No changes needed
- Already handles input processing and animation state transitions
- Already supports all required movement states (idle, walk, run, jump)

#### EventBus
- No changes needed
- Already used for scene-ready communication

## Data Models

### Input State (Existing)
```typescript
interface InputState {
  left: boolean;      // Left arrow key
  right: boolean;     // Right arrow key
  down: boolean;      // Down arrow key
  jump: boolean;      // Up arrow or spacebar
  attack: boolean;    // Z key
  fireBreath: boolean; // X key
  run: boolean;       // Shift key
}
```

### Scene Configuration
```typescript
// Game scene dimensions (from main.ts)
width: 1024
height: 768

// Bowser starting position (proposed)
bowserStartX: 200  // Left side of screen, on ground
bowserStartY: 600  // Near bottom, accounting for sprite height

// Background positioning
backgroundX: 512   // Center of 1024px width
backgroundY: 384   // Center of 768px height
```

## Correctness Properties


*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Background loads and displays correctly
*For any* Game scene initialization, the scene should load the scene-1-bg texture, create a background image using that texture, and position it to cover the visible game area (centered at the game's midpoint).
**Validates: Requirements 1.1, 1.2**

### Property 2: Scene-1-bg asset is cached
*For any* Preloader scene execution, after the preload phase completes, the texture cache should contain the 'scene-1-bg' key with a valid texture.
**Validates: Requirements 1.3**

### Property 3: Scene emits ready event
*For any* Game scene creation, the scene should emit the 'current-scene-ready' event via EventBus with the scene instance as the payload.
**Validates: Requirements 1.4**

### Property 4: Horizontal movement responds to input
*For any* input state with left or right pressed, Bowser's position should change in the corresponding direction over time, and releasing the key should stop movement in that direction.
**Validates: Requirements 2.1, 2.2, 2.4**

### Property 5: Jump input triggers jump state
*For any* grounded Bowser with jump input active, the BowserSprite state should transition to JUMP_RISE.
**Validates: Requirements 2.3**

### Property 6: Movement direction controls animation and sprite flip
*For any* input state with horizontal movement, the sprite should play a walking animation and flip horizontally based on direction (flipped for left, normal for right).
**Validates: Requirements 2.5, 2.6**

### Property 7: Airborne state shows jump animation
*For any* BowserSprite with isGrounded = false, the sprite should play either jump-rise or jump-fall animation depending on vertical velocity.
**Validates: Requirements 2.7**

### Property 8: Idle state shows idle animation
*For any* BowserSprite with no input and isGrounded = true, the sprite should play the idle animation.
**Validates: Requirements 2.8**

### Property 9: Bowser spawns in visible area
*For any* Game scene initialization, Bowser's starting position should be within the game bounds (x: 0-1024, y: 0-768) and positioned at a reasonable ground level.
**Validates: Requirements 3.1**

### Property 10: Bowser renders above background
*For any* Game scene with both background and Bowser sprite, Bowser's depth value should be greater than the background's depth value, ensuring visibility.
**Validates: Requirements 3.2**

### Property 11: MainMenu transitions to Game scene
*For any* MainMenu scene with the changeScene() method called, the Phaser scene manager should start the 'Game' scene.
**Validates: Requirements 4.1**

## Error Handling

### Asset Loading Failures
- **Issue**: scene-1-bg.png fails to load
- **Handling**: Preloader should log a warning and use a fallback colored rectangle or the default background
- **User Impact**: Game continues with degraded visuals rather than crashing

### Missing Input System
- **Issue**: Keyboard input is not available (this.input.keyboard is null)
- **Handling**: Game scene should check for null and skip input processing in update loop
- **User Impact**: Game renders but doesn't respond to input (edge case for unusual browsers)

### BowserSprite Creation Failure
- **Issue**: BowserSprite constructor fails or sprite is null
- **Handling**: Game scene should check for null bowserSprite before calling update()
- **User Impact**: Scene renders without player character (should be caught in testing)

### Animation Missing
- **Issue**: Required Bowser animation doesn't exist in cache
- **Handling**: BowserSprite already checks if animation exists before playing
- **User Impact**: Sprite renders but doesn't animate (should be caught in testing)

## Testing Strategy

### Unit Testing Framework
We will use **Vitest** as specified in the project's vitest.config.ts. Vitest is already configured and provides:
- Fast test execution with Vite's transformation pipeline
- TypeScript support out of the box
- Jest-compatible API
- Built-in code coverage

### Property-Based Testing Framework
We will use **fast-check** for property-based testing in TypeScript. Fast-check provides:
- Arbitrary generators for creating random test inputs
- Shrinking capabilities to find minimal failing cases
- Integration with Vitest
- TypeScript type safety

Installation:
```bash
npm install --save-dev fast-check
```

### Testing Approach

#### Unit Tests
Unit tests will verify specific examples and integration points:
- Scene initialization creates expected game objects
- Input handling correctly builds InputState objects
- Scene transitions work correctly
- Asset loading completes successfully

Example unit test structure:
```typescript
describe('Game Scene', () => {
  it('should create background image on initialization', () => {
    // Test specific example of scene creation
  });
  
  it('should create BowserSprite at starting position', () => {
    // Test specific spawn coordinates
  });
});
```

#### Property-Based Tests
Property-based tests will verify universal properties across many random inputs:
- Movement behavior works for any valid input combination
- Animation states are correct for any sequence of inputs
- Sprite positioning remains valid for any movement
- Scene initialization works regardless of execution order

Each property-based test will:
- Run a minimum of 100 iterations to ensure thorough coverage
- Use fast-check's arbitrary generators to create random inputs
- Be tagged with a comment referencing the design document property
- Use the format: `**Feature: first-level-scene, Property {number}: {property_text}**`

Example property test structure:
```typescript
import fc from 'fast-check';

describe('BowserSprite Movement Properties', () => {
  it('Property 4: Horizontal movement responds to input', () => {
    /**
     * Feature: first-level-scene, Property 4: Horizontal movement responds to input
     * Validates: Requirements 2.1, 2.2, 2.4
     */
    fc.assert(
      fc.property(
        fc.record({
          left: fc.boolean(),
          right: fc.boolean(),
          // ... other input fields
        }),
        (input) => {
          // Test that movement responds correctly
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Test Organization
- Unit tests: Co-located with source files using `.test.ts` suffix
- Property tests: Co-located with source files using `.test.ts` suffix
- Test utilities: Shared helpers for creating mock scenes and sprites

### Coverage Goals
- All correctness properties must have corresponding property-based tests
- Critical paths (scene initialization, input handling) must have unit tests
- Edge cases (null checks, missing assets) should be covered by unit tests

