/**
 * Bowser sprite system type definitions
 */

/**
 * Enumeration of all possible Bowser character states
 */
export enum BowserState {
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

/**
 * Configuration interface for defining animation parameters
 */
export interface BowserAnimationConfig {
  /** Animation identifier (e.g., 'bowser-idle') */
  key: string;
  /** Frame indices from sprite sheet */
  frames: number[];
  /** Frames per second (default: 10) */
  frameRate?: number;
  /** -1 for loop, 0 for once, n for n times */
  repeat: number;
}

/**
 * Interface for passing input state to the sprite system
 */
export interface InputState {
  left: boolean;
  right: boolean;
  down: boolean;
  jump: boolean;
  attack: boolean;
  fireBreath: boolean;
  run: boolean;
}
