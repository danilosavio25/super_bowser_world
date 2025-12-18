# Design Document: Start Screen

## Overview

The Start Screen serves as the entry point to Super Bowser World, establishing the game's narrative premise and visual identity. This design transforms the existing basic MainMenu scene into a polished, thematic start screen that immerses players in the alternate reality where Bowser fights to reclaim his invaded kingdom from the villainous Mario.

The implementation will enhance the current MainMenu scene with improved visual presentation, interactive menu buttons, atmospheric animations, and proper integration with the React-Phaser bridge architecture. The design prioritizes quick load times, responsive layout, and clear user interaction patterns.

## Architecture

### Component Structure

```
┌─────────────────────────────────────────┐
│           React Layer (App.tsx)         │
│  - Manages application state            │
│  - Handles scene transition triggers    │
│  - Provides UI overlay (if needed)      │
└──────────────┬──────────────────────────┘
               │
               │ EventBus Communication
               │
┌──────────────▼──────────────────────────┐
│      PhaserGame Component (Bridge)      │
│  - Initializes Phaser game instance     │
│  - Exposes scene references via ref     │
│  - Listens to 'current-scene-ready'     │
└──────────────┬──────────────────────────┘
               │
               │
┌──────────────▼──────────────────────────┐
│      MainMenu Scene (Start Screen)      │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │   Background Layer (depth: 0)   │   │
│  │   - Thematic background image   │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │   Logo Layer (depth: 100)       │   │
│  │   - Game logo with animation    │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │   Title Layer (depth: 100)      │   │
│  │   - "Super Bowser World" text   │   │
│  │   - Animated effects            │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │   Menu Layer (depth: 200)       │   │
│  │   - Interactive buttons         │   │
│  │   - Start Game, Options, etc.   │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

### Scene Flow

```mermaid
graph LR
    A[Boot] --> B[Preloader]
    B --> C[MainMenu/Start Screen]
    C --> D[Game Scene]
    C --> E[Options Scene - Future]
    D --> F[GameOver Scene]
    F --> C
```

### Event Communication

The Start Screen uses the EventBus pattern for React-Phaser communication:

1. **Scene Ready Event**: `EventBus.emit('current-scene-ready', this)` - Fired when MainMenu scene completes initialization
2. **Scene Transition**: React components can call `scene.changeScene()` via the exposed ref
3. **Animation Control**: React can trigger or control animations through exposed scene methods

## Components and Interfaces

### MainMenu Scene (Enhanced)

**Responsibilities:**
- Render all visual elements (background, logo, title, menu buttons)
- Handle user input for menu interactions
- Manage animations and visual effects
- Transition to other scenes
- Communicate scene state via EventBus

**Key Properties:**
```typescript
class MainMenu extends Scene {
    background: GameObjects.Image;
    logo: GameObjects.Image;
    title: GameObjects.Text;
    startButton: GameObjects.Text;
    optionsButton?: GameObjects.Text;
    logoTween: Phaser.Tweens.Tween | null;
    titleTween: Phaser.Tweens.Tween | null;
}
```

**Key Methods:**
```typescript
create(): void
// Initializes all visual elements, sets up interactivity, starts animations

changeScene(): void
// Cleans up resources and transitions to Game scene

createMenuButton(x: number, y: number, text: string, callback: () => void): GameObjects.Text
// Factory method for creating interactive menu buttons with hover effects

setupButtonInteractivity(button: GameObjects.Text, callback: () => void): void
// Configures pointer events and visual feedback for buttons
```

### React Integration (App.tsx)

**Current Integration Points:**
- `phaserRef`: Reference to PhaserGame component exposing game and scene instances
- `currentActiveScene`: Callback that receives scene instance when 'current-scene-ready' fires
- `changeScene`: Method to trigger scene transitions from React

**Proposed Enhancements:**
- Remove demo buttons (Toggle Movement, Add Sprite, sprite position display)
- Simplify to minimal UI overlay or remove React UI entirely for start screen
- Keep EventBus communication for future features (settings, audio controls)

### Asset Requirements

**Required Assets:**
- `background`: Thematic background image (1024x768 or larger)
- `logo`: Game logo image (transparent PNG recommended)
- Font: System font or custom web font for title and buttons

**Asset Loading:**
All assets must be preloaded in the Preloader scene before MainMenu is started.

## Data Models

### Scene Configuration

```typescript
interface MainMenuConfig {
    sceneKey: string;              // 'MainMenu'
    canvasWidth: number;           // 1024
    canvasHeight: number;          // 768
    backgroundColor: string;       // '#028af8'
}
```

### Visual Element Positions

```typescript
interface LayoutPositions {
    background: { x: number; y: number };     // Center: (512, 384)
    logo: { x: number; y: number };           // Upper center: (512, 200)
    title: { x: number; y: number };          // Below logo: (512, 350)
    startButton: { x: number; y: number };    // Center-lower: (512, 500)
    optionsButton?: { x: number; y: number }; // Below start: (512, 560)
}
```

### Animation Configuration

```typescript
interface LogoAnimationConfig {
    targets: GameObjects.Image;
    duration: number;              // 2000ms
    scaleX: { from: number; to: number };  // Subtle pulse: 1.0 to 1.05
    scaleY: { from: number; to: number };  // Subtle pulse: 1.0 to 1.05
    ease: string;                  // 'Sine.easeInOut'
    yoyo: boolean;                 // true
    repeat: number;                // -1 (infinite)
}

interface TitleAnimationConfig {
    targets: GameObjects.Text;
    duration: number;              // 1500ms
    alpha: { from: number; to: number };   // Fade: 0.8 to 1.0
    ease: string;                  // 'Linear'
    yoyo: boolean;                 // true
    repeat: number;                // -1 (infinite)
}
```

### Button Style Configuration

```typescript
interface ButtonStyle {
    fontFamily: string;            // 'Arial Black'
    fontSize: number;              // 32
    color: string;                 // '#ffffff'
    stroke: string;                // '#000000'
    strokeThickness: number;       // 6
    align: string;                 // 'center'
}

interface ButtonHoverStyle {
    color: string;                 // '#ffff00' (yellow highlight)
    scale: number;                 // 1.1 (slight enlargement)
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Menu buttons are vertically arranged

*For any* set of menu buttons created in the Start Screen, each button's y-coordinate should be greater than the previous button's y-coordinate, ensuring a logical top-to-bottom arrangement.

**Validates: Requirements 2.3, 2.5, 5.3**

### Property 2: Interactive buttons provide hover feedback

*For any* menu button, when a pointer-over event occurs, the button's visual properties (color or scale) should change to indicate interactivity, and when a pointer-out event occurs, the properties should revert to their original state.

**Validates: Requirements 2.4**

### Property 3: Visual elements maintain depth ordering

*For any* Start Screen scene, the depth values of visual elements should follow the correct layering order: background elements should have lower depth values than foreground elements (background < logo/title < menu buttons).

**Validates: Requirements 3.4**

### Property 4: Scene transitions clean up resources

*For any* scene transition from MainMenu to another scene, all active tweens should be stopped and animation references should be cleared to prevent memory leaks.

**Validates: Requirements 4.4, 6.5**

### Property 5: Title and logo are centered horizontally

*For any* game canvas width, the title and logo x-coordinates should be positioned at the horizontal center (width / 2).

**Validates: Requirements 5.1**

### Property 6: Title is positioned in upper screen region

*For any* game canvas height, the title's y-coordinate should be positioned in the upper half of the screen (y < height / 2).

**Validates: Requirements 5.2**

## Error Handling

### Asset Loading Errors

**Scenario:** Required assets (background, logo) are not available in texture cache

**Handling Strategy:**
- Check for asset existence before creating game objects
- Log descriptive error messages to console
- Display fallback text or colored rectangles if assets are missing
- Prevent scene from entering broken state

```typescript
create() {
    if (!this.textures.exists('background')) {
        console.error('Background texture not found. Ensure Preloader loaded assets.');
        this.add.rectangle(512, 384, 1024, 768, 0x333333);
    } else {
        this.background = this.add.image(512, 384, 'background');
    }
}
```

### Scene Transition Errors

**Scenario:** Attempting to transition to a scene that doesn't exist

**Handling Strategy:**
- Validate scene key before calling `scene.start()`
- Catch and log any scene transition errors
- Provide fallback behavior (stay on current scene)

```typescript
changeScene() {
    try {
        if (this.scene.manager.keys['Game']) {
            this.cleanupResources();
            this.scene.start('Game');
        } else {
            console.error('Game scene not found in scene manager');
        }
    } catch (error) {
        console.error('Scene transition failed:', error);
    }
}
```

### EventBus Communication Errors

**Scenario:** EventBus is not available or listeners are not registered

**Handling Strategy:**
- Check for EventBus existence before emitting
- Use try-catch around event emissions
- Log warnings if communication fails but don't block scene initialization

```typescript
create() {
    // ... scene setup ...
    
    try {
        if (EventBus) {
            EventBus.emit('current-scene-ready', this);
        }
    } catch (error) {
        console.warn('Failed to emit current-scene-ready event:', error);
    }
}
```

### Animation Errors

**Scenario:** Tween targets are invalid or animations fail to start

**Handling Strategy:**
- Validate game objects exist before creating tweens
- Store tween references and check for null before operations
- Gracefully handle tween cleanup failures

```typescript
createLogoAnimation() {
    if (!this.logo) {
        console.warn('Cannot animate logo: logo object not found');
        return;
    }
    
    try {
        this.logoTween = this.tweens.add({
            targets: this.logo,
            // ... config ...
        });
    } catch (error) {
        console.error('Failed to create logo animation:', error);
        this.logoTween = null;
    }
}
```

## Testing Strategy

### Unit Testing Approach

The Start Screen will use **Vitest** as the testing framework, leveraging its fast execution and TypeScript support. Unit tests will focus on:

**Scene Initialization Tests:**
- Verify that the MainMenu scene constructor sets the correct scene key
- Test that the create method initializes all required game objects
- Confirm that EventBus.emit is called with correct parameters

**Button Creation Tests:**
- Test the createMenuButton factory method with various inputs
- Verify button text content, positioning, and styling
- Confirm that buttons are created with correct depth values

**Scene Transition Tests:**
- Test that changeScene method stops active tweens
- Verify that scene.start is called with the correct scene key
- Confirm cleanup of animation references

**Asset Validation Tests:**
- Test behavior when required textures are missing
- Verify fallback rendering when assets are unavailable

**Example Unit Test Structure:**
```typescript
describe('MainMenu Scene', () => {
    let scene: MainMenu;
    
    beforeEach(() => {
        scene = new MainMenu();
        // Mock Phaser dependencies
    });
    
    it('should initialize with correct scene key', () => {
        expect(scene.scene.key).toBe('MainMenu');
    });
    
    it('should emit current-scene-ready event on create', () => {
        const emitSpy = vi.spyOn(EventBus, 'emit');
        scene.create();
        expect(emitSpy).toHaveBeenCalledWith('current-scene-ready', scene);
    });
});
```

### Property-Based Testing Approach

The Start Screen will use **fast-check** as the property-based testing library for TypeScript. Property tests will verify universal behaviors across many generated inputs:

**Configuration:**
- Each property test will run a minimum of 100 iterations
- Tests will use fast-check's built-in generators and custom generators for game-specific data
- Each test will be tagged with a comment referencing the design document property

**Property Test Coverage:**

**Property 1: Menu buttons are vertically arranged**
- Generator: Create arrays of button configurations with random y-coordinates
- Test: After sorting by intended order, verify each button's y > previous button's y
- Tag: `// Feature: start-screen, Property 1: Menu buttons are vertically arranged`

**Property 2: Interactive buttons provide hover feedback**
- Generator: Create button configurations with random initial styles
- Test: Simulate pointer-over, verify style changes; simulate pointer-out, verify reversion
- Tag: `// Feature: start-screen, Property 2: Interactive buttons provide hover feedback`

**Property 3: Visual elements maintain depth ordering**
- Generator: Create sets of game objects with random depth values
- Test: Verify background.depth < logo.depth < button.depth
- Tag: `// Feature: start-screen, Property 3: Visual elements maintain depth ordering`

**Property 4: Scene transitions clean up resources**
- Generator: Create scenes with random numbers of active tweens
- Test: Call changeScene, verify all tweens are stopped and references are null
- Tag: `// Feature: start-screen, Property 4: Scene transitions clean up resources`

**Property 5: Title and logo are centered horizontally**
- Generator: Create random canvas widths (within reasonable bounds)
- Test: Verify title.x === canvasWidth / 2 and logo.x === canvasWidth / 2
- Tag: `// Feature: start-screen, Property 5: Title and logo are centered horizontally`

**Property 6: Title is positioned in upper screen region**
- Generator: Create random canvas heights (within reasonable bounds)
- Test: Verify title.y < canvasHeight / 2
- Tag: `// Feature: start-screen, Property 6: Title is positioned in upper screen region`

**Example Property Test Structure:**
```typescript
import fc from 'fast-check';

describe('MainMenu Scene Properties', () => {
    // Feature: start-screen, Property 1: Menu buttons are vertically arranged
    it('should arrange menu buttons vertically', () => {
        fc.assert(
            fc.property(
                fc.array(fc.record({
                    text: fc.string(),
                    order: fc.integer({ min: 0, max: 10 })
                }), { minLength: 2, maxLength: 5 }),
                (buttonConfigs) => {
                    const scene = new MainMenu();
                    const buttons = buttonConfigs
                        .sort((a, b) => a.order - b.order)
                        .map((config, index) => 
                            scene.createMenuButton(512, 500 + (index * 60), config.text, () => {})
                        );
                    
                    for (let i = 1; i < buttons.length; i++) {
                        expect(buttons[i].y).toBeGreaterThan(buttons[i - 1].y);
                    }
                }
            ),
            { numRuns: 100 }
        );
    });
});
```

### Integration Testing

While not the primary focus, integration tests will verify:
- React-Phaser bridge communication via EventBus
- Scene transitions between MainMenu and Game scenes
- Asset loading pipeline from Preloader to MainMenu

### Test Execution Strategy

1. **Implementation-First Development**: Implement scene features before writing corresponding tests
2. **Unit Tests First**: Write unit tests for individual methods and components
3. **Property Tests Second**: Write property-based tests for universal behaviors
4. **Continuous Validation**: Run tests after each implementation task to catch regressions early
5. **Checkpoint Testing**: Ensure all tests pass at designated checkpoints in the implementation plan

## Implementation Notes

### Phaser Version Compatibility

This design targets **Phaser 3.90.0**. Key APIs used:
- `Scene.add.image()` - Create image game objects
- `Scene.add.text()` - Create text game objects
- `Scene.tweens.add()` - Create animations
- `GameObjects.setDepth()` - Control rendering order
- `GameObjects.setInteractive()` - Enable pointer events
- `Scene.scene.start()` - Transition between scenes

### Performance Considerations

**Tween Optimization:**
- Use `yoyo: true` instead of creating separate forward/backward tweens
- Set `repeat: -1` for infinite loops rather than chaining tweens
- Limit simultaneous tweens to 2-3 for smooth performance

**Asset Management:**
- All assets loaded in Preloader scene (no runtime loading)
- Use texture atlas for multiple small images (future optimization)
- Compress images appropriately for web delivery

**Memory Management:**
- Stop all tweens before scene transitions
- Clear references to game objects when transitioning
- Use `scene.shutdown()` event for cleanup if needed

### Accessibility Considerations

**Visual Clarity:**
- High contrast text (white text with black stroke)
- Large, readable font sizes (32px+ for buttons)
- Clear visual feedback on hover states

**Keyboard Navigation (Future Enhancement):**
- Add keyboard event listeners for menu navigation
- Support Enter key for button activation
- Support arrow keys for menu item selection

### Future Enhancements

**Phase 2 Features:**
- Options/Settings menu scene
- Credits scene
- Save game selection
- Difficulty selection
- Audio controls (BGM, SFX volume)

**Visual Polish:**
- Particle effects on menu hover
- Background parallax scrolling
- Character animations on start screen
- Transition effects between scenes (fade, wipe)

**Narrative Elements:**
- Brief story text or cutscene before gameplay
- Character dialogue on start screen
- Animated intro sequence
