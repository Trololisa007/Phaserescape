
// You can write more code here

/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Restart extends Phaser.GameObjects.Container {

	constructor(scene, x, y) {
		super(scene, x ?? 0, y ?? 0);

		// restart
		const restart = scene.add.rectangle(0, 0, 128, 128);
		restart.setInteractive(new Phaser.Geom.Rectangle(0, 0, 128, 128), Phaser.Geom.Rectangle.Contains);
		restart.scaleX = 0.29428992166179047;
		restart.scaleY = 0.29428992166179047;
		restart.isFilled = true;
		this.add(restart);

		this.restart = restart;

		/* START-USER-CTR-CODE */
		this.restart.on("pointerup", () => {this.scene.scene.restart()})
		/* END-USER-CTR-CODE */
	}

	/** @type {Phaser.GameObjects.Rectangle} */
	restart;

	/* START-USER-CODE */

	// Write your code here.

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
