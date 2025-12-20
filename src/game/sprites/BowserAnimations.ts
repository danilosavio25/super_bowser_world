/**
 * Bowser animation configuration constants
 */

import { BowserAnimationConfig } from './BowserTypes';

/**
 * Default frame rate for animations (frames per second)
 */
const DEFAULT_FRAME_RATE = 10;

/**
 * Helper function to get the default frame rate
 * @returns The default frame rate of 10 fps
 */
export function getDefaultFrameRate(): number {
  return DEFAULT_FRAME_RATE;
}

/**
 * Validation result for animation configuration
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

/**
 * Validates an animation configuration
 * @param config The animation configuration to validate
 * @param maxFrameIndex Optional maximum frame index to validate against
 * @returns Validation result with any errors found
 */
export function validateAnimationConfig(
  config: BowserAnimationConfig,
  maxFrameIndex?: number
): ValidationResult {
  const errors: string[] = [];

  // Check that frames array exists and is not empty
  if (!config.frames || config.frames.length === 0) {
    errors.push(`Animation '${config.key}' has no frames defined`);
  } else {
    // Check that all frame indices are non-negative integers
    for (let i = 0; i < config.frames.length; i++) {
      const frame = config.frames[i];
      
      if (!Number.isInteger(frame)) {
        errors.push(`Animation '${config.key}' frame ${i} is not an integer: ${frame}`);
      } else if (frame < 0) {
        errors.push(`Animation '${config.key}' frame ${i} is negative: ${frame}`);
      } else if (maxFrameIndex !== undefined && frame > maxFrameIndex) {
        errors.push(`Animation '${config.key}' frame ${i} exceeds max index ${maxFrameIndex}: ${frame}`);
      }
    }
  }

  // Check that frameRate is positive if specified
  if (config.frameRate !== undefined && config.frameRate <= 0) {
    errors.push(`Animation '${config.key}' has invalid frame rate: ${config.frameRate}`);
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Animation configurations for all Bowser states
 * Defines frame indices, frame rates, and repeat settings
 * Spritesheet: 640x256 with 64x64 frames = 10 cols x 4 rows = 40 frames
 * Row 0: frames 0-9, Row 1: frames 10-19, Row 2: frames 20-29, Row 3: frames 30-39
 */
export const BOWSER_ANIMATIONS: BowserAnimationConfig[] = [
  {
    key: 'bowser-idle',
    frames: [0],
    frameRate: 8,
    repeat: -1
  },
  {
    key: 'bowser-walk',
    frames: [1, 2, 3, 4],  // Sequential frames for walk cycle
    frameRate: 10,
    repeat: -1
  },
  {
    key: 'bowser-run',
    frames: [1, 2, 3, 4],  // Same as walk but faster
    frameRate: 14,
    repeat: -1
  },
  {
    key: 'bowser-crouch',
    frames: [5],
    frameRate: 10,
    repeat: 0
  },
  {
    key: 'bowser-jump-rise',
    frames: [6],
    frameRate: 10,
    repeat: 0
  },
  {
    key: 'bowser-jump-fall',
    frames: [7],
    frameRate: 10,
    repeat: 0
  },
  {
    key: 'bowser-attack',
    frames: [10, 11, 12],
    frameRate: 12,
    repeat: 0
  },
  {
    key: 'bowser-fire-breath',
    frames: [13, 14, 15],
    frameRate: 10,
    repeat: 0
  },
  {
    key: 'bowser-hit',
    frames: [16],
    frameRate: 10,
    repeat: 0
  }
];
