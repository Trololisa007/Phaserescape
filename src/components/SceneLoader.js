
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
		this.gameObject.on("pointerup", this.lazyLoad, this);
		this.gameObject.scene.events.once(Phaser.Scenes.Events.REMOVED_FROM_SCENE, () => { 
			this.gameObject.off("pointerup", this.lazyLoad, this)
		})
		
		this.isPressed = false
		this.gameObject.on('pointerout', () => { this.isPressed = false });
		this.gameObject.on('pointerdown', () => { this.isPressed = true });
		/* END-USER-CTR-CODE */
	}

	/** @returns {SceneLoader} */
	static getComponent(gameObject) {
		return gameObject["__SceneLoader"];
	}

	/** @type {string} */
	sceneKey = "";

	/* START-USER-CODE */
	async lazyLoad() {
		if (!this.isPressed) {return}
		this.isPressed = false
		let sceneKey = this.sceneKey
		// start scene if already loaded. if not, load and then start.
		if (!this.gameObject.scene.scene.get(sceneKey)) {
			var module = await import(`../../src/scenes/${this.sceneKey}.js`);
			var SceneClass = module.default;
			this.gameObject.scene.scene.add(sceneKey, SceneClass, false);
		}
		this.gameObject.scene.scene.start(sceneKey);
	}

	
	start() {		
		
	}
	/* END-USER-CODE */

	
}

/* END OF COMPILED CODE */

// You can write more code here
