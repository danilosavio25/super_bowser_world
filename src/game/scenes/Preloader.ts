import { Scene } from 'phaser';

export class Preloader extends Scene {
    constructor() {
        super('Preloader');
    }

    init() {
        //  We loaded this image in our Boot Scene, so we can display it here
        this.add.image(512, 384, 'background');

        //  A simple progress bar. This is the outline of the bar.
        this.add.rectangle(512, 384, 468, 32).setStrokeStyle(1, 0xffffff);

        //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
        const bar = this.add.rectangle(512 - 230, 384, 4, 28, 0xffffff);

        //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
        this.load.on('progress', (progress: number) => {

            //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
            bar.width = 4 + (460 * progress);

        });
    }

    preload() {
        //  Load the assets for the game - Replace with your own assets
        this.load.setPath('assets');

        this.load.image('logo', 'logo.png');
        this.load.image('star', 'star.png');
        this.load.image('scene-1-bg', 'scene-1-bg.png');

        // Load Bowser as atlas for irregular frame sizes
        this.load.atlas('bowser', 'bowser-spritesheet.png', 'bowser-atlas.json');
    }

    create() {
        //  When all the assets have loaded, it's often worth creating global objects here that the rest of the game can use.
        //  For example, you can define global animations here, so we can use them in other scenes.

        //  Create Bowser animations using atlas frame names
        this.anims.create({
            key: 'bowser-idle',
            frames: [{ key: 'bowser', frame: 'idle_0' }],
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'bowser-walk',
            frames: [
                { key: 'bowser', frame: 'walk_0' },
                { key: 'bowser', frame: 'walk_1' },
                { key: 'bowser', frame: 'walk_2' },
                { key: 'bowser', frame: 'walk_3' },
                { key: 'bowser', frame: 'walk_4' },
                { key: 'bowser', frame: 'walk_5' },
                { key: 'bowser', frame: 'walk_6' },
                { key: 'bowser', frame: 'walk_7' },
                { key: 'bowser', frame: 'walk_8' },
                { key: 'bowser', frame: 'walk_9' }
            ],
            frameRate: 12,
            repeat: -1
        });

        this.anims.create({
            key: 'bowser-run',
            frames: [
                { key: 'bowser', frame: 'run_0' },
                { key: 'bowser', frame: 'run_1' },
                { key: 'bowser', frame: 'run_2' },
                { key: 'bowser', frame: 'run_3' },
                { key: 'bowser', frame: 'run_4' },
                { key: 'bowser', frame: 'run_5' },
                { key: 'bowser', frame: 'run_6' },
                { key: 'bowser', frame: 'run_7' },
                { key: 'bowser', frame: 'run_8' },
                { key: 'bowser', frame: 'run_9' }
            ],
            frameRate: 16,
            repeat: -1
        });

        this.anims.create({
            key: 'bowser-crouch',
            frames: [{ key: 'bowser', frame: 'crouch_0' }],
            frameRate: 10,
            repeat: 0
        });

        this.anims.create({
            key: 'bowser-jump-rise',
            frames: [{ key: 'bowser', frame: 'jump_0' }],
            frameRate: 10,
            repeat: 0
        });

        this.anims.create({
            key: 'bowser-jump-fall',
            frames: [{ key: 'bowser', frame: 'jump_0' }],
            frameRate: 10,
            repeat: 0
        });

        this.anims.create({
            key: 'bowser-attack',
            frames: [
                { key: 'bowser', frame: 'attack_0' },
                { key: 'bowser', frame: 'attack_1' },
                { key: 'bowser', frame: 'attack_2' },
                { key: 'bowser', frame: 'attack_3' },
                { key: 'bowser', frame: 'attack_4' },
                { key: 'bowser', frame: 'attack_5' },
                { key: 'bowser', frame: 'attack_6' }
            ],
            frameRate: 12,
            repeat: 0
        });

        this.anims.create({
            key: 'bowser-fire-breath',
            frames: [
                { key: 'bowser', frame: 'fire_0' },
                { key: 'bowser', frame: 'fire_1' },
                { key: 'bowser', frame: 'fire_2' }
            ],
            frameRate: 8,
            repeat: 0
        });

        this.anims.create({
            key: 'bowser-hit',
            frames: [
                { key: 'bowser', frame: 'hit_0' },
                { key: 'bowser', frame: 'hit_1' }
            ],
            frameRate: 10,
            repeat: 0
        });

        // Fireball projectile animation
        this.anims.create({
            key: 'fireball',
            frames: [
                { key: 'bowser', frame: 'fire_0' },
                { key: 'bowser', frame: 'fire_1' },
                { key: 'bowser', frame: 'fire_2' }
            ],
            frameRate: 12,
            repeat: -1
        });

        //  Move to the MainMenu. You could also swap this for a Scene Transition, such as a camera fade.
        this.scene.start('MainMenu');
    }
}
