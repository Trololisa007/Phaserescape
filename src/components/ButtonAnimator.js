
// You can write more code here

/* START OF COMPILED CODE */

import UserComponent from "../../phaserjs_editor_scripts_base/UserComponent.js";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class ButtonAnimator extends UserComponent {

	constructor(gameObject) {
		super(gameObject);

		this.gameObject = gameObject;
		gameObject["__ButtonAnimator"] = this;

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	/** @returns {ButtonAnimator} */
	static getComponent(gameObject) {
		return gameObject["__ButtonAnimator"];
	}

	/** @type {string} */
	texOver = "";
	/** @type {string} */
	texOut = "";
	/** @type {string} */
	texOn = "";

	/* START-USER-CODE */

	start() {
		this.gameObject.setInteractive()

		this.gameObject.on("pointerover", () => {

			this.gameObject.setFrame(this.texOver);
		});
		this.gameObject.on("pointerout", () => {

			this.gameObject.setFrame(this.texOut);
		});
		this.gameObject.on("pointerdown", () => {

			this.gameObject.setFrame(this.texOn);
		});
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
