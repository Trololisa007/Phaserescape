
// You can write more code here

/* START OF COMPILED CODE */

import UserComponent from "../../phaserjs_editor_scripts_base/UserComponent.js";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class SceneLoader extends UserComponent {

	constructor(gameObject) {
		super(gameObject);

		this.gameObject = gameObject;
		gameObject["__SceneLoader"] = this;

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	/** @returns {SceneLoader} */
	static getComponent(gameObject) {
		return gameObject["__SceneLoader"];
	}

	/** @type {string} */
	sceneKey = "";

	/* START-USER-CODE */

	start() {		

		this.gameObject.on("pointerup", () => {
			this.lazyLoad(this.sceneKey)
			// this.scene.scene.start(this.sceneKey);
		});
	}
	/* END-USER-CODE */

	async lazyLoad(sceneKey) {
		// start scene if already loaded. if not, load and then start.
		if (!this.gameObject.scene.scene.get(sceneKey)) {
			const module = await import(`../../src/scenes/${this.sceneKey}.js`);
			const SceneClass = module.default;
			this.gameObject.scene.scene.add(sceneKey, SceneClass, true);
		} else {
			this.gameObject.scene.scene.start(sceneKey);
		}
	}
}

/* END OF COMPILED CODE */

// You can write more code here
