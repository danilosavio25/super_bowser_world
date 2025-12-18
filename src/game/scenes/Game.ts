import { EventBus } from '../EventBus';
import { Scene } from 'phaser';
import { BowserSprite } from '../sprites/BowserSprite';
import { InputState } from '../sprites/BowserTypes';

export class Game extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    bowserSprite: BowserSprite | null = null;
    cursors: Phaser.Types.Input.Keyboard.CursorKeys | null = null;
    keys: {
        shift?: Phaser.Input.Keyboard.Key;
        space?: Phaser.Input.Keyboard.Key;
        z?: Phaser.Input.Keyboard.Key;
        x?: Phaser.Input.Keyboard.Key;
    } = {};

    constructor ()
    {
        super('Game');
    }

    create ()
    {
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor(0x87CEEB);

        // Display scene-1-bg background, centered to fill the game area
        this.background = this.add.image(512, 384, 'scene-1-bg');
        this.background.setDepth(0);

        // Create BowserSprite instance at starting position
        this.bowserSprite = new BowserSprite(this, 200, 600);
        this.bowserSprite.getSprite().setDepth(10);

        // Set up input handling
        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
            this.keys.shift = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
            this.keys.space = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
            this.keys.z = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
            this.keys.x = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.X);
        }

        EventBus.emit('current-scene-ready', this);
    }

    update ()
    {
        if (!this.bowserSprite || !this.cursors) {
            return;
        }

        // Build input state from keyboard
        const inputState: InputState = {
            left: this.cursors.left?.isDown ?? false,
            right: this.cursors.right?.isDown ?? false,
            down: this.cursors.down?.isDown ?? false,
            jump: (this.cursors.up?.isDown ?? false) || (this.keys.space?.isDown ?? false),
            attack: this.keys.z?.isDown ?? false,
            fireBreath: this.keys.x?.isDown ?? false,
            run: this.keys.shift?.isDown ?? false
        };

        // For now, assume always grounded (will be replaced with physics later)
        const isGrounded = true;

        // Movement speeds
        const walkSpeed = 4;
        const runSpeed = 7;
        const speed = inputState.run ? runSpeed : walkSpeed;

        // Get the sprite for position updates
        const sprite = this.bowserSprite.getSprite();

        // Apply horizontal movement
        if (inputState.left) {
            sprite.x -= speed;
        } else if (inputState.right) {
            sprite.x += speed;
        }

        // Update BowserSprite (handles animations)
        this.bowserSprite.update(inputState, isGrounded);
    }

    changeScene ()
    {
        this.scene.start('GameOver');
    }
}
