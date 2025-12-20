import { GameObjects, Scene } from 'phaser';

import { EventBus } from '../EventBus';

export class MainMenu extends Scene
{
    background: GameObjects.Image;
    startButton: GameObjects.Text;

    constructor ()
    {
        super('MainMenu');
    }

    create ()
    {
        const centerX = this.scale.width / 2;
        const centerY = this.scale.height / 2;

        // Background layer (depth: 0) - with fallback
        if (this.textures.exists('background')) {
            this.background = this.add.image(centerX, centerY, 'background').setDepth(0);
            // Scale background to fit game dimensions
            this.background.setDisplaySize(this.scale.width, this.scale.height);
        } else {
            console.warn('Background texture not found. Using fallback.');
            this.add.rectangle(centerX, centerY, this.scale.width, this.scale.height, 0x333333).setDepth(0);
        }

        // Menu buttons (depth: 200)
        this.startButton = this.createMenuButton(centerX, centerY, 'Start Game', () => this.changeScene());

        try {
            EventBus.emit('current-scene-ready', this);
        } catch (error) {
            console.warn('Failed to emit current-scene-ready event:', error);
        }
    }

    createMenuButton(x: number, y: number, text: string, callback: () => void): GameObjects.Text
    {
        const button = this.add.text(x, y, text, {
            fontFamily: 'Arial Black',
            fontSize: 32,
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6,
            align: 'center'
        }).setOrigin(0.5).setDepth(200);

        this.setupButtonInteractivity(button, callback);

        return button;
    }

    setupButtonInteractivity(button: GameObjects.Text, callback: () => void): void
    {
        button.setInteractive({ useHandCursor: true });

        button.on('pointerover', () => {
            button.setColor('#ffff00');
            button.setScale(1.1);
        });

        button.on('pointerout', () => {
            button.setColor('#ffffff');
            button.setScale(1);
        });

        button.on('pointerdown', callback);
    }
    
    changeScene ()
    {
        this.scene.start('Game');
    }
}
