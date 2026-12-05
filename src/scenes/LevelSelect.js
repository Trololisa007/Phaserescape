
// You can write more code here

/* START OF COMPILED CODE */

import ButtonAnimator from "../components/ButtonAnimator.js";
import SceneLoader from "../components/SceneLoader.js";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class LevelSelect extends Phaser.Scene {

	constructor() {
		super("LevelSelect");

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	/** @returns {void} */
	editorCreate() {

		// dino
		this.add.image(-323, 152, "dino");

		// menubkgr
		const menubkgr = this.add.image(2, 0, "menubkgr");
		menubkgr.setOrigin(0.0284935921284077, 0.006974264039100287);

		// w3
		this.add.image(1181, 725, "w3");

		// w2
		this.add.image(761, 609, "w2");

		// w1
		this.add.image(798, 608, "w1");

		// Level1-1A
		const level1_1A = this.add.image(311.5, 506, "buttons", "buttonW1Top1.png");

		// buttonLock1_png_1
		this.add.image(917.5, 546, "buttons", "buttonLock1.png");

		// buttonLock1_png_2
		this.add.image(1220.5, 546, "buttons", "buttonLock1.png");

		// buttonLock1_png_4
		this.add.image(614.5, 737, "buttons", "buttonLock1.png");

		// buttonLock1_png_5
		this.add.image(917.5, 737, "buttons", "buttonLock1.png");

		// buttonLock1_png_6
		this.add.image(1220.5, 737, "buttons", "buttonLock1.png");

		// text
		const text = this.add.text(201, 475, "", {});
		text.text = "Level1";
		text.setStyle({ "color": "#0c57a9ff", "fontSize": "36px", "stroke": "#0c57a9ff", "strokeThickness": 4 });

		// pufflescape_Logo
		const pufflescape_Logo = this.add.image(760, 152, "Pufflescape_Logo");
		pufflescape_Logo.scaleX = 0.8751793368259682;
		pufflescape_Logo.scaleY = 0.8751793368259682;

		// close1_png
		this.add.image(1480, 39, "buttons", "close1.png");

		// buttonW1Bottom4_png_1
		this.add.image(614, 585, "buttons", "buttonW1Bottom4.png");

		// buttonW1Top1_png_2
		const buttonW1Top1_png_2 = this.add.image(614, 505, "buttons", "buttonW1Top1.png");

		// text_2
		const text_2 = this.add.text(509, 475, "", {});
		text_2.text = "Level2";
		text_2.setStyle({ "color": "#0c57a9ff", "fontSize": "36px", "stroke": "#0c57a9ff", "strokeThickness": 4 });

		// text_3
		const text_3 = this.add.text(-528, 276, "", {});
		text_3.text = "emotional support dino";
		text_3.setStyle({ "fontSize": "30px" });

		// Level1-1A_1
		const level1_1A_1 = this.add.image(311.10824000676246, 695.4783690717665, "buttons", "buttonW1Top1.png");

		// buttonW1Bottom4_png_2
		this.add.image(310.60824000676246, 775.4783690717665, "buttons", "buttonW1Bottom4.png");

		// text_1
		const text_1 = this.add.text(200.60824000676246, 664.4783690717665, "", {});
		text_1.text = "Level 5";
		text_1.setStyle({ "color": "#0c57a9ff", "fontSize": "36px", "stroke": "#0c57a9ff", "strokeThickness": 4 });

		// buttonLock1_png
		this.add.image(615, 545, "buttons", "buttonLock1.png");

		// lvl1Challenge
		const lvl1Challenge = this.add.image(311, 586, "buttons", "buttonW1Bottom1.png");

		// Level1-1A_2
		const level1_1A_2 = this.add.image(614, 505, "buttons", "buttonW1Top1.png");

		// level1_1A (components)
		const level1_1AButtonAnimator = new ButtonAnimator(level1_1A);
		level1_1AButtonAnimator.texOver = "buttonW1Top2.png";
		level1_1AButtonAnimator.texOut = "buttonW1Top1.png";
		level1_1AButtonAnimator.texOn = "buttonW1Top3.png";
		const level1_1ASceneLoader = new SceneLoader(level1_1A);
		level1_1ASceneLoader.sceneKey = "Level1_1A";

		// buttonW1Top1_png_2 (components)
		const buttonW1Top1_png_2ButtonAnimator = new ButtonAnimator(buttonW1Top1_png_2);
		buttonW1Top1_png_2ButtonAnimator.texOver = "buttonW1Top2.png";
		buttonW1Top1_png_2ButtonAnimator.texOut = "buttonW1Top1.png";
		buttonW1Top1_png_2ButtonAnimator.texOn = "buttonW1Top3.png";

		// level1_1A_1 (components)
		const level1_1A_1ButtonAnimator = new ButtonAnimator(level1_1A_1);
		level1_1A_1ButtonAnimator.texOver = "buttonW1Top2.png";
		level1_1A_1ButtonAnimator.texOut = "buttonW1Top1.png";
		level1_1A_1ButtonAnimator.texOn = "buttonW1Top3.png";
		const level1_1A_1SceneLoader = new SceneLoader(level1_1A_1);
		level1_1A_1SceneLoader.sceneKey = "Level1_5A";

		// lvl1Challenge (components)
		const lvl1ChallengeButtonAnimator = new ButtonAnimator(lvl1Challenge);
		lvl1ChallengeButtonAnimator.texOver = "buttonW1Bottom2.png";
		lvl1ChallengeButtonAnimator.texOut = "buttonW1Bottom1.png";
		lvl1ChallengeButtonAnimator.texOn = "buttonW1Bottom3.png";
		const lvl1ChallengeSceneLoader = new SceneLoader(lvl1Challenge);
		lvl1ChallengeSceneLoader.sceneKey = "Level1_1B";

		// level1_1A_2 (components)
		const level1_1A_2ButtonAnimator = new ButtonAnimator(level1_1A_2);
		level1_1A_2ButtonAnimator.texOver = "buttonW1Top2.png";
		level1_1A_2ButtonAnimator.texOut = "buttonW1Top1.png";
		level1_1A_2ButtonAnimator.texOn = "buttonW1Top3.png";
		const level1_1A_2SceneLoader = new SceneLoader(level1_1A_2);
		level1_1A_2SceneLoader.sceneKey = "Level1_2A";

		this.events.emit("scene-awake");
	}

	/* START-USER-CODE */

	// Write your code here

	create() {
		// this.scene.add("Level1_1A", Level1_1A, false)
		this.editorCreate();
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
