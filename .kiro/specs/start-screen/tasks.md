# Implementation Plan: Start Screen

- [x] 1. Set up testing infrastructure
  - Install and configure Vitest for unit testing
  - Install and configure fast-check for property-based testing
  - Create test file structure for MainMenu scene tests
  - Configure test scripts in package.json
  - _Requirements: All (testing foundation)_

- [x] 2. Enhance MainMenu scene with improved visual layout
  - [x] 2.1 Update title text to "Super Bowser World" with enhanced styling
    - Modify the title text content and styling in the create method
    - Apply appropriate font family, size, color, and stroke
    - Position title in the upper half of the screen
    - Set correct depth value for proper layering
    - _Requirements: 1.1, 5.1, 5.2_

  - [ ]* 2.2 Write property test for title positioning
    - **Property 5: Title and logo are centered horizontally**
    - **Property 6: Title is positioned in upper screen region**
    - **Validates: Requirements 5.1, 5.2**

  - [x] 2.3 Update logo positioning and styling
    - Adjust logo position to upper center area
    - Set appropriate depth value
    - Ensure logo is centered horizontally
    - _Requirements: 1.3, 5.1_

  - [x] 2.4 Verify background image is properly displayed
    - Ensure background is loaded and displayed at correct position
    - Set background depth to 0 for proper layering
    - _Requirements: 1.2_

  - [ ]* 2.5 Write property test for depth ordering
    - **Property 3: Visual elements maintain depth ordering**
    - **Validates: Requirements 3.4**

- [x] 3. Implement interactive menu buttons
  - [x] 3.1 Create menu button factory method
    - Write createMenuButton method that accepts position, text, and callback
    - Apply consistent button styling (font, color, stroke)
    - Set appropriate depth value for menu layer
    - Return the created text game object
    - _Requirements: 2.1, 2.3_

  - [x] 3.2 Implement button interactivity and hover effects
    - Write setupButtonInteractivity method
    - Add pointer-over event handler to change color/scale
    - Add pointer-out event handler to revert to original style
    - Add pointer-down event handler to execute callback
    - _Requirements: 2.4_

  - [ ]* 3.3 Write property test for button hover feedback
    - **Property 2: Interactive buttons provide hover feedback**
    - **Validates: Requirements 2.4**

  - [x] 3.4 Create "Start Game" button using factory method
    - Call createMenuButton with appropriate position and text
    - Wire up callback to trigger scene transition
    - Store button reference as class property
    - _Requirements: 2.1, 2.2_

  - [x] 3.5 Implement vertical button arrangement
    - Position buttons in logical top-to-bottom order
    - Use consistent spacing between buttons (60px recommended)
    - Center buttons horizontally
    - _Requirements: 2.3, 5.3_

  - [ ]* 3.6 Write property test for button vertical arrangement
    - **Property 1: Menu buttons are vertically arranged**
    - **Validates: Requirements 2.3, 2.5, 5.3**

- [x] 4. Add animations and visual effects
  - [x] 4.1 Create logo animation with subtle pulse effect
    - Implement tween for logo with scale animation
    - Use Sine.easeInOut easing for smooth motion
    - Configure yoyo and infinite repeat
    - Store tween reference in logoTween property
    - _Requirements: 3.1, 3.2, 3.5_

  - [x] 4.2 Create title animation with fade effect
    - Implement tween for title with alpha animation
    - Use appropriate easing function
    - Configure yoyo and infinite repeat
    - Store tween reference in titleTween property
    - _Requirements: 1.4, 3.5_

  - [ ]* 4.3 Write unit tests for animation creation
    - Test that logo animation is created with correct configuration
    - Test that title animation is created with correct configuration
    - Verify tweens are stored in class properties
    - _Requirements: 3.1, 3.2, 3.5_

- [x] 5. Implement scene transition and cleanup
  - [x] 5.1 Update changeScene method with proper cleanup
    - Stop logoTween if it exists and is playing
    - Stop titleTween if it exists and is playing
    - Set tween references to null
    - Call scene.start('Game') to transition
    - _Requirements: 4.2, 4.4, 6.5_

  - [ ]* 5.2 Write property test for resource cleanup
    - **Property 4: Scene transitions clean up resources**
    - **Validates: Requirements 4.4, 6.5**

  - [ ]* 5.3 Write unit test for scene transition
    - Test that changeScene stops all active tweens
    - Verify that scene.start is called with 'Game' parameter
    - Confirm tween references are cleared
    - _Requirements: 2.2, 4.2, 4.4_

- [x] 6. Implement EventBus integration
  - [x] 6.1 Ensure EventBus emission in create method
    - Verify EventBus.emit('current-scene-ready', this) is called
    - Add error handling around event emission
    - _Requirements: 1.5, 4.1, 4.5_

  - [ ]* 6.2 Write unit test for EventBus integration
    - Test that 'current-scene-ready' event is emitted
    - Verify scene instance is passed as payload
    - Test error handling when EventBus is unavailable
    - _Requirements: 1.5, 4.5_

- [x] 7. Add error handling and asset validation
  - [x] 7.1 Implement asset existence checks
    - Check for background texture before creating image
    - Check for logo texture before creating image
    - Add fallback rendering for missing assets
    - Log descriptive error messages
    - _Requirements: 6.1, 6.3_

  - [ ]* 7.2 Write unit tests for error handling
    - Test behavior when background texture is missing
    - Test behavior when logo texture is missing
    - Verify fallback rendering is applied
    - Test error logging functionality
    - _Requirements: 6.1, 6.3_

- [x] 8. Clean up React integration (App.tsx)
  - [x] 8.1 Remove demo UI elements
    - Remove "Toggle Movement" button and handler
    - Remove "Add New Sprite" button and handler
    - Remove sprite position display
    - Keep changeScene button for testing or remove if not needed
    - Simplify App component to minimal UI
    - _Requirements: 4.1 (clean integration)_

  - [ ]* 8.2 Write integration test for React-Phaser bridge
    - Test that PhaserGame component exposes scene via ref
    - Verify currentActiveScene callback receives MainMenu instance
    - Test that React can trigger changeScene through ref
    - _Requirements: 4.1, 4.2_

- [x] 9. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Optional: Add placeholder for future menu options
  - [x] 10.1 Create optional "Options" button (commented out or disabled)
    - Add commented code for options button creation
    - Position below "Start Game" button
    - Document that this is for future implementation
    - _Requirements: 2.5_

  - [x] 10.2 Create optional "Credits" button (commented out or disabled)
    - Add commented code for credits button creation
    - Position below "Options" button
    - Document that this is for future implementation
    - _Requirements: 2.5_
