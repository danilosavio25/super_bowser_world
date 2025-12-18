import { GameObjects, Scene } from 'phaser';

import { EventBus } from '../EventBus';

export class MainMenu extends Scene
{
    background: GameObjects.Image;
    logo: GameObjects.Image;
    title: GameObjects.Text;
    startButton: GameObjects.Text;
    logoTween: Phaser.Tweens.Tween | null;
    titleTween: Phaser.Tweens.Tween | null;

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
        } else {
            console.warn('Background texture not found. Using fallback.');
            this.add.rectangle(centerX, centerY, this.scale.width, this.scale.height, 0x333333).setDepth(0);
        }

        // Logo layer (depth: 100) - with fallback
        if (this.textures.exists('logo')) {
            this.logo = this.add.image(centerX, 200, 'logo').setDepth(100);
        } else {
            console.warn('Logo texture not found. Skipping logo display.');
        }

        // Title layer (depth: 100) - positioned below logo, in upper half
        this.title = this.add.text(centerX, 350, 'Super Bowser World', {
            fontFamily: 'Arial Black', 
            fontSize: 48, 
            color: '#ffffff',
            stroke: '#000000', 
            strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5).setDepth(100);

        // Menu buttons (depth: 200)
        this.startButton = this.createMenuButton(centerX, 500, 'Start Game', () => this.changeScene());

        // Future menu options - uncomment when implementing
        // this.createMenuButton(centerX, 560, 'Options', () => this.scene.start('Options'));
        // this.createMenuButton(centerX, 620, 'Credits', () => this.scene.start('Credits'));

        // Start animations
        this.createLogoAnimation();
        this.createTitleAnimation();

        try {
            EventBus.emit('current-scene-ready', this);
        } catch (error) {
            console.warn('Failed to emit current-scene-ready event:', error);
        }
    }

    createLogoAnimation(): void
    {
        if (!this.logo) {
            return;
        }

        this.logoTween = this.tweens.add({
            targets: this.logo,
            scaleX: 1.05,
            scaleY: 1.05,
            duration: 2000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });
    }

    createTitleAnimation(): void
    {
        this.titleTween = this.tweens.add({
            targets: this.title,
            alpha: { from: 0.8, to: 1 },
            duration: 1500,
            ease: 'Linear',
            yoyo: true,
            repeat: -1
        });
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
        // Clean up logo tween
        if (this.logoTween)
        {
            this.logoTween.stop();
            this.logoTween = null;
        }

        // Clean up title tween
        if (this.titleTween)
        {
            this.titleTween.stop();
            this.titleTween = null;
        }

        this.scene.start('Game');
    }
}
