import { EventBus } from '../EventBus';
import { Scene } from 'phaser';
import { BowserSprite } from '../sprites/BowserSprite';
import { InputState } from '../sprites/BowserTypes';

export class Game extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    gameText: Phaser.GameObjects.Text;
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
        this.camera.setBackgroundColor(0x00ff00);

        this.background = this.add.image(512, 384, 'background');
        this.background.setAlpha(0.5);

        this.gameText = this.add.text(512, 384, 'Make something fun!\nand share it with us:\nsupport@phaser.io', {
            fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5).setDepth(100);

        // Create BowserSprite instance
        this.bowserSprite = new BowserSprite(this, 400, 500);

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
            jump: this.cursors.up?.isDown ?? false,
            attack: this.keys.z?.isDown ?? false,
            fireBreath: this.keys.x?.isDown ?? false,
            run: this.keys.shift?.isDown ?? false
        };

        // For now, assume always grounded (will be replaced with physics later)
        const isGrounded = true;

        // Update BowserSprite
        this.bowserSprite.update(inputState, isGrounded);
    }

    changeScene ()
    {
        this.scene.start('GameOver');
    }
}
