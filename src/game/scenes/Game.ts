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

    // Jump physics
    private velocityY: number = 0;
    private groundY: number = 720;  // Floor position near bottom of screen
    private gravity: number = 1.2;
    private jumpForce: number = -22;
    private isGrounded: boolean = true;

    constructor ()
    {
        super('Game');
    }

    create ()
    {
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor(0x87CEEB);

        // Display scene-1-bg background, fit to game canvas
        this.background = this.add.image(512, 384, 'scene-1-bg');
        this.background.setDisplaySize(1024, 768);
        this.background.setDepth(0);

        // Create BowserSprite instance at starting position
        this.bowserSprite = new BowserSprite(this, 200, 720);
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

        const sprite = this.bowserSprite.getSprite();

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

        // Jump logic
        if (inputState.jump && this.isGrounded) {
            this.velocityY = this.jumpForce;
            this.isGrounded = false;
        }

        // Apply gravity
        if (!this.isGrounded) {
            this.velocityY += this.gravity;
            sprite.y += this.velocityY;

            // Check if landed
            if (sprite.y >= this.groundY) {
                sprite.y = this.groundY;
                this.velocityY = 0;
                this.isGrounded = true;
            }
        }

        // Update vertical velocity for animation state
        this.bowserSprite.setVerticalVelocity(this.velocityY);

        // Movement speeds
        const walkSpeed = 4;
        const runSpeed = 7;
        const speed = inputState.run ? runSpeed : walkSpeed;

        // Apply horizontal movement
        if (inputState.left) {
            sprite.x -= speed;
        } else if (inputState.right) {
            sprite.x += speed;
        }

        // Update BowserSprite (handles animations)
        this.bowserSprite.update(inputState, this.isGrounded);
    }

    changeScene ()
    {
        this.scene.start('GameOver');
    }
}
