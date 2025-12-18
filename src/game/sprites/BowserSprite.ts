/**
 * BowserSprite class - Main sprite controller for Bowser character
 */

import Phaser from 'phaser';
import { BowserState, InputState } from './BowserTypes';

/**
 * Main class managing the Bowser character sprite
 */
export class BowserSprite {
  private sprite: Phaser.GameObjects.Sprite;
  private currentState: BowserState;
  private scene: Phaser.Scene;
  private verticalVelocity: number = 0;

  /**
   * Creates a new BowserSprite instance
   * @param scene The Phaser scene to add the sprite to
   * @param x Initial x coordinate
   * @param y Initial y coordinate
   */
  constructor(scene: Phaser.Scene, x: number, y: number) {
    this.scene = scene;
    
    // Create the Phaser sprite
    this.sprite = scene.add.sprite(x, y, 'bowser');
    
    // Initialize to idle state
    this.currentState = BowserState.IDLE;
    
    // Play the idle animation if it exists
    if (this.sprite.anims && this.sprite.anims.exists('bowser-idle')) {
      this.sprite.play('bowser-idle');
    }

    // Set up animation complete listener for priority animations
    this.sprite.on('animationcomplete', () => {
      // When a priority animation completes, transition to idle
      if (this.isPriorityState()) {
        this.setState(BowserState.IDLE);
      }
    });
  }

  /**
   * Gets the current state of the sprite
   * @returns The current BowserState
   */
  getState(): BowserState {
    return this.currentState;
  }

  /**
   * Sets the state of the sprite and triggers appropriate animation
   * @param state The new state to transition to
   */
  setState(state: BowserState): void {
    // Only transition if state is different
    if (this.currentState === state) {
      return;
    }

    this.currentState = state;
    
    // Play the corresponding animation
    const animationKey = `bowser-${state}`;
    if (this.sprite.anims && this.sprite.anims.exists(animationKey)) {
      this.sprite.play(animationKey);
    }
  }

  /**
   * Gets the underlying Phaser sprite object
   * @returns The Phaser sprite
   */
  getSprite(): Phaser.GameObjects.Sprite {
    return this.sprite;
  }

  /**
   * Sets the facing direction of the sprite
   * @param direction The direction to face ('left' or 'right')
   */
  setFacingDirection(direction: 'left' | 'right'): void {
    // Left direction flips the sprite, right direction shows normal
    this.sprite.flipX = direction === 'left';
  }

  /**
   * Sets the vertical velocity for jump state tracking
   * @param velocity The vertical velocity (negative = descending)
   */
  setVerticalVelocity(velocity: number): void {
    this.verticalVelocity = velocity;
  }

  /**
   * Checks if the current state is a priority animation that cannot be interrupted
   * @returns True if in a priority state (attack, fire breath, hit)
   */
  private isPriorityState(): boolean {
    return this.currentState === BowserState.ATTACK ||
           this.currentState === BowserState.FIRE_BREATH ||
           this.currentState === BowserState.HIT;
  }

  /**
   * Update method to be called each frame
   * @param input Current input state
   * @param isGrounded Whether the character is on the ground
   */
  update(input: InputState, isGrounded: boolean): void {
    // Priority animations cannot be interrupted
    if (this.isPriorityState()) {
      return;
    }

    // Check for fire breath input
    if (input.fireBreath) {
      this.setState(BowserState.FIRE_BREATH);
      return;
    }

    // Check for attack input
    if (input.attack) {
      this.setState(BowserState.ATTACK);
      return;
    }

    // Handle airborne states
    if (!isGrounded) {
      // Check if descending (negative velocity means falling)
      if (this.verticalVelocity < 0) {
        this.setState(BowserState.JUMP_FALL);
      } else {
        // Still rising or at peak
        this.setState(BowserState.JUMP_RISE);
      }
      
      // Update facing direction even while airborne
      if (input.left) {
        this.setFacingDirection('left');
      } else if (input.right) {
        this.setFacingDirection('right');
      }
      return;
    }

    // Check for jump input while grounded
    if (input.jump && isGrounded) {
      this.setState(BowserState.JUMP_RISE);
      return;
    }

    // Check for crouch input while grounded
    if (input.down && isGrounded) {
      this.setState(BowserState.CROUCH);
      return;
    }

    // Check for horizontal movement
    const hasHorizontalMovement = input.left || input.right;
    
    if (hasHorizontalMovement) {
      // Update facing direction
      if (input.left) {
        this.setFacingDirection('left');
      } else if (input.right) {
        this.setFacingDirection('right');
      }
      
      // Check if running or walking
      if (input.run) {
        // Running with run modifier
        this.setState(BowserState.RUN);
      } else {
        // Walking without run modifier
        this.setState(BowserState.WALK);
      }
    } else {
      // No movement input - return to idle
      this.setState(BowserState.IDLE);
    }
  }

  /**
   * Applies damage to the sprite, triggering hit animation and flash effect
   */
  takeDamage(): void {
    // Transition to hit state
    this.setState(BowserState.HIT);
    
    // Apply flashing effect using tint
    const flashDuration = 100; // milliseconds per flash
    const flashCount = 3;
    
    // Create a flashing sequence
    this.scene.tweens.add({
      targets: this.sprite,
      alpha: 0.3,
      duration: flashDuration,
      yoyo: true,
      repeat: flashCount - 1,
      onComplete: () => {
        // Restore full alpha after flashing
        this.sprite.alpha = 1;
      }
    });
  }

  /**
   * Destroys the sprite and cleans up resources
   */
  destroy(): void {
    if (this.sprite) {
      this.sprite.destroy();
    }
  }
}
