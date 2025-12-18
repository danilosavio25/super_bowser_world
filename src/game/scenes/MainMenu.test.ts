import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MainMenu } from './MainMenu';

// Mock Phaser's Scene class
vi.mock('phaser', () => ({
    GameObjects: {
        Image: class {},
        Text: class {}
    },
    Scene: class {
        scene = { key: 'MainMenu' };
        add = {
            image: vi.fn(() => ({ setDepth: vi.fn().mockReturnThis() })),
            text: vi.fn(() => ({ 
                setOrigin: vi.fn().mockReturnThis(), 
                setDepth: vi.fn().mockReturnThis(),
                setInteractive: vi.fn().mockReturnThis(),
                on: vi.fn().mockReturnThis()
            }))
        };
        tweens = {
            add: vi.fn(() => ({
                stop: vi.fn(),
                isPlaying: vi.fn(() => true),
                pause: vi.fn(),
                play: vi.fn()
            }))
        };
    }
}));

vi.mock('../EventBus', () => ({
    EventBus: {
        emit: vi.fn()
    }
}));

describe('MainMenu Scene', () => {
    let scene: MainMenu;

    beforeEach(() => {
        vi.clearAllMocks();
        scene = new MainMenu();
    });

    it('should initialize with correct scene key', () => {
        expect(scene.scene.key).toBe('MainMenu');
    });
});
