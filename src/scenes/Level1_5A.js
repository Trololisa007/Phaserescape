
// You can write more code here

/* START OF COMPILED CODE */

import { CreateWorld } from "../box2d/PhaserBox2D.js";
import { SetWorldScale } from "../box2d/PhaserBox2D.js";
import { b2DefaultWorldDef } from "../box2d/PhaserBox2D.js";
import { PhaserDebugDraw } from "../box2d/PhaserDebugDraw.js";
import Ground from "./Ground.js";
import Gate from "./Gate.js";
import Puffle from "./Puffle.js";
import oberrySingular from "./oberrySingular.js";
import key from "./key.js";
import Restart from "./Restart.js";
import Exit from "./Exit.js";
import { WorldStep } from "../box2d/PhaserBox2D.js";
import { UpdateWorldSprites } from "../box2d/PhaserBox2D.js";
import { b2World_Draw } from "../box2d/PhaserBox2D.js";
import { b2WorldId } from "../box2d/PhaserBox2D.js";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Level1_5A extends Phaser.Scene {

	constructor() {
		super("Level1_5A");

		/** @type {Puffle} */
		this.puffle;
		/** @type {b2WorldId} */
		this.worldId;
		/** @type {Phaser.GameObjects.Graphics} */
		this.debugGraphics;


		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	/** @returns {void} */
	editorCreate() {
		// Box2D world creation
		SetWorldScale(65);
		const world = CreateWorld({ worldDef: { 
			...b2DefaultWorldDef(), 
			contactHertz: 60, 
			contactDampingRatio: 0, 
			enableSleep: false
		}});
		this.worldId = world.worldId;

		// rectangle_1
		const rectangle_1 = this.add.rectangle(865, 446, 2269, 1236);
		rectangle_1.isFilled = true;
		rectangle_1.fillColor = 1973790;

		// level5Ground
		this.add.image(704, 448, "Level5Ground");

		// layer_1
		const layer_1 = this.add.layer();

		// ground
		const ground = new Ground(this, 637, 660, 108, 55);
		ground.angle = -6;
		layer_1.add(ground);

		// ground_1
		const ground_1 = new Ground(this, 571, 698, 108, 55);
		ground_1.angle = -55.00000000000006;
		layer_1.add(ground_1);

		// ground_2
		const ground_2 = new Ground(this, 493, 785, 211, 55);
		ground_2.angle = -47;
		layer_1.add(ground_2);

		// ground_3
		const ground_3 = new Ground(this, 402, 859, 211, 55);
		ground_3.angle = -36;
		layer_1.add(ground_3);

		// ground_4
		const ground_4 = new Ground(this, 334, 901, 211, 55);
		ground_4.angle = -21;
		layer_1.add(ground_4);

		// ground_5
		const ground_5 = new Ground(this, 249, 925, 211, 55);
		ground_5.angle = -12;
		layer_1.add(ground_5);

		// ground_6
		const ground_6 = new Ground(this, 154, 939, 440, 55);
		ground_6.angle = 0;
		layer_1.add(ground_6);

		// ground_7
		const ground_7 = new Ground(this, 37, 930, 213, 55);
		ground_7.angle = 13;
		layer_1.add(ground_7);

		// ground_8
		const ground_8 = new Ground(this, 746, 667, 135, 55);
		ground_8.scaleX = 1;
		ground_8.scaleY = 1;
		ground_8.angle = 13;
		layer_1.add(ground_8);

		// ground_9
		const ground_9 = new Ground(this, 950, 790, 373, 55);
		ground_9.scaleX = 1;
		ground_9.scaleY = 1;
		ground_9.angle = 37;
		layer_1.add(ground_9);

		// ground_10
		const ground_10 = new Ground(this, 1064, 872, 373, 55);
		ground_10.scaleX = 1;
		ground_10.scaleY = 1;
		ground_10.angle = 33;
		layer_1.add(ground_10);

		// ground_11
		const ground_11 = new Ground(this, 1172, 904, 205, 55);
		ground_11.scaleX = 1;
		ground_11.scaleY = 1;
		ground_11.angle = -16;
		layer_1.add(ground_11);

		// ground_12
		const ground_12 = new Ground(this, 1359, 886, 205, 55);
		ground_12.scaleX = 1;
		ground_12.scaleY = 1;
		ground_12.angle = 3;
		layer_1.add(ground_12);

		// ground_13
		const ground_13 = new Ground(this, 60, 666, 214, 29);
		ground_13.scaleX = 1;
		ground_13.scaleY = 1;
		ground_13.angle = -45.00000000000006;
		layer_1.add(ground_13);

		// ground_14
		const ground_14 = new Ground(this, 231, 580, 214, 29);
		ground_14.scaleX = 1;
		ground_14.scaleY = 1;
		ground_14.angle = -10;
		layer_1.add(ground_14);

		// ground_15
		const ground_15 = new Ground(this, 321, 566, 214, 29);
		ground_15.scaleX = 1;
		ground_15.scaleY = 1;
		ground_15.angle = -4;
		layer_1.add(ground_15);

		// ground_16
		const ground_16 = new Ground(this, 476, 516, 145, 29);
		ground_16.scaleX = 1;
		ground_16.scaleY = 1;
		ground_16.angle = -39;
		layer_1.add(ground_16);

		// ground_17
		const ground_17 = new Ground(this, 526, 450, 63, 29);
		ground_17.scaleX = 1;
		ground_17.scaleY = 1;
		ground_17.angle = 43;
		layer_1.add(ground_17);

		// ground_18
		const ground_18 = new Ground(this, 449, 421, 123, 33);
		ground_18.scaleX = 1;
		ground_18.scaleY = 1;
		ground_18.angle = 10;
		layer_1.add(ground_18);

		// ground_19
		const ground_19 = new Ground(this, 274, 445, 255, 33);
		ground_19.scaleX = 1;
		ground_19.scaleY = 1;
		ground_19.angle = -16;
		layer_1.add(ground_19);

		// ground_20
		const ground_20 = new Ground(this, 86, 473, 255, 33);
		ground_20.scaleX = 1;
		ground_20.scaleY = 1;
		ground_20.angle = 0;
		layer_1.add(ground_20);

		// ground_21
		const ground_21 = new Ground(this, 882, 380, 206, 33);
		ground_21.scaleX = 1;
		ground_21.scaleY = 1;
		ground_21.angle = -42;
		layer_1.add(ground_21);

		// ground_22
		const ground_22 = new Ground(this, 1096, 316, 297, 33);
		ground_22.scaleX = 1;
		ground_22.scaleY = 1;
		ground_22.angle = 0;
		layer_1.add(ground_22);

		// ground_23
		const ground_23 = new Ground(this, 967, 444, 297, 33);
		ground_23.scaleX = 1;
		ground_23.scaleY = 1;
		ground_23.angle = 0;
		layer_1.add(ground_23);

		// ground_24
		const ground_24 = new Ground(this, 1031, 454, 297, 33);
		ground_24.scaleX = 1;
		ground_24.scaleY = 1;
		ground_24.angle = 9;
		layer_1.add(ground_24);

		// ground_25
		const ground_25 = new Ground(this, 1254, 457, 175, 33);
		ground_25.scaleX = 1;
		ground_25.scaleY = 1;
		ground_25.angle = -14;
		layer_1.add(ground_25);

		// ground_26
		const ground_26 = new Ground(this, 1328, 413, 78, 33);
		ground_26.scaleX = 1;
		ground_26.scaleY = 1;
		ground_26.angle = 92;
		layer_1.add(ground_26);

		// ground_27
		const ground_27 = new Ground(this, 1320, 357, 58, 33);
		ground_27.scaleX = 1;
		ground_27.scaleY = 1;
		ground_27.angle = 68;
		layer_1.add(ground_27);

		// ground_28
		const ground_28 = new Ground(this, 1280, 328, 79, 33);
		ground_28.scaleX = 1;
		ground_28.scaleY = 1;
		ground_28.angle = 17;
		layer_1.add(ground_28);

		// ground_29
		const ground_29 = new Ground(this, -45, 475, 1090, 89);
		ground_29.scaleX = 1;
		ground_29.scaleY = 1;
		ground_29.angle = 90;
		layer_1.add(ground_29);

		// ground_30
		const ground_30 = new Ground(this, 1494, 427, 502, -54);
		ground_30.scaleX = 1;
		ground_30.scaleY = 1;
		ground_30.angle = -90;
		layer_1.add(ground_30);

		// ground_31
		const ground_31 = new Ground(this, 1451, 136, 502, -54);
		ground_31.scaleX = 1;
		ground_31.scaleY = 1;
		ground_31.angle = -101;
		layer_1.add(ground_31);

		// ground_32
		const ground_32 = new Ground(this, 1443, 638, 175, 58);
		ground_32.scaleX = 1;
		ground_32.scaleY = 1;
		ground_32.angle = -1;
		layer_1.add(ground_32);

		// ground_33
		const ground_33 = new Ground(this, 1469, 604, 175, 58);
		ground_33.scaleX = 1;
		ground_33.scaleY = 1;
		ground_33.angle = -33;
		layer_1.add(ground_33);

		// ground_34
		const ground_34 = new Ground(this, 1515, 387, 1090, 89);
		ground_34.scaleX = 1;
		ground_34.scaleY = 1;
		ground_34.angle = -90;
		layer_1.add(ground_34);

		// ground_35
		const ground_35 = new Ground(this, 1488, 221, 1090, 89);
		ground_35.scaleX = 1;
		ground_35.scaleY = 1;
		ground_35.angle = -102;
		layer_1.add(ground_35);

		// gate
		const gate = new Gate(this, 1344, 773);
		this.add.existing(gate);

		// puffle
		const puffle = new Puffle(this, 107, 825);
		this.add.existing(puffle);

		// oberry1
		const oberry1 = new oberrySingular(this, 1162, 245);
		this.add.existing(oberry1);

		// exitOver
		const exitOver = this.add.image(1396, 706, "exitOver");
		exitOver.scaleX = 0.9548678780088681;
		exitOver.scaleY = 0.9548678780088681;
		exitOver.visible = false;

		// sprite_2
		const sprite_2 = new key(this, 118, 407);
		this.add.existing(sprite_2);

		// oberry2
		const oberry2 = new oberrySingular(this, 621, 65);
		this.add.existing(oberry2);

		// restart
		const restart = new Restart(this, 89, 66);
		this.add.existing(restart);

		// exit
		const exit = new Exit(this, 1476, 45);
		this.add.existing(exit);

		// Box2D debug graphics
		this.debugGraphics = this.add.graphics();
		this.debugDraw = new PhaserDebugDraw(this.debugGraphics, this.game.scale.width, this.game.scale.height, 65);

		// ground_29 (prefab fields)
		ground_29.material = "wall";

		// ground_30 (prefab fields)
		ground_30.material = "wall";

		// ground_31 (prefab fields)
		ground_31.material = "wall";

		// ground_32 (prefab fields)
		ground_32.material = "iceSlick";

		// ground_33 (prefab fields)
		ground_33.material = "iceSlick";

		// ground_34 (prefab fields)
		ground_34.material = "wall";

		// ground_35 (prefab fields)
		ground_35.material = "wall";

		// puffle (prefab fields)
		puffle.scale = 0.8;

		this.puffle = puffle;

		this.events.emit("scene-awake");
	}

	updateWord(time, delta) {

		WorldStep({ worldId: this.worldId, deltaTime: delta });
		UpdateWorldSprites(this.worldId);
		this.debugGraphics.clear();
		b2World_Draw(this.worldId, this.debugDraw);
	}


	/* START-USER-CODE */
	update(time, delta) {

		WorldStep({ worldId: this.worldId, deltaTime: delta, subStepCount: 10 });
		UpdateWorldSprites(this.worldId);
		if (this.debugDraw) {
			this.debugGraphics.clear();
			b2World_Draw(this.worldId, this.debugDraw);
		}
	}

	// Write your code here

	create() {

		this.editorCreate();
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
