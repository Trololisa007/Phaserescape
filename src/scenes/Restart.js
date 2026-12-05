
// You can write more code here

/* START OF COMPILED CODE */

import ButtonAnimator from "../components/ButtonAnimator.js";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Restart extends Phaser.GameObjects.Container {

	constructor(scene, x, y) {
		super(scene, x ?? 0, y ?? 0);

		// restart
		const restart = scene.add.image(0, 0, "pauseMenu", "restartOut.png");
		this.add(restart);

		// restart (components)
		const restartButtonAnimator = new ButtonAnimator(restart);
		restartButtonAnimator.texOver = "restartOver.png";
		restartButtonAnimator.texOut = "restartOut.png";
		restartButtonAnimator.texOn = "restartOn.png";

		this.restart = restart;

		/* START-USER-CTR-CODE */
		this.isPressed = false
		this.restart.on('pointerout', () => { this.isPressed = false });
		this.restart.on('pointerdown', () => { this.isPressed = true });
		this.restart.on("pointerup", () => {
			if (!this.isPressed) {return}
			this.isPressed = false
			this.scene.scene.restart()})
		/* END-USER-CTR-CODE */
	}

	/** @type {Phaser.GameObjects.Image} */
	restart;

	/* START-USER-CODE */

	// Write your code here.

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
