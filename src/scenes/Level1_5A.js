
// You can write more code here

/* START OF COMPILED CODE */

import { CreateWorld } from "../box2d/PhaserBox2D.js";
import { SetWorldScale } from "../box2d/PhaserBox2D.js";
import { b2DefaultWorldDef } from "../box2d/PhaserBox2D.js";
import Ground from "./Ground.js";
import Gate from "./Gate.js";
import Puffle from "./Puffle.js";
import oberrySingular from "./oberrySingular.js";
import key from "./key.js";
import Ice from "./Ice.js";
import Restart from "./Restart.js";
import Exit from "./Exit.js";
import { WorldStep } from "../box2d/PhaserBox2D.js";
import { UpdateWorldSprites } from "../box2d/PhaserBox2D.js";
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


		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	/** @returns {void} */
	editorCreate() {
		// Box2D world creation
		SetWorldScale(60);
		const world = CreateWorld({ worldDef: { 
			...b2DefaultWorldDef(), 
			hitEventThreshold: 0, 
			contactHertz: 60, 
			contactDampingRatio: 0, 
			maximumLinearVelocity: 4000, 
			enableSleep: false
		}});
		this.worldId = world.worldId;

		// level5BG
		this.add.image(760, 480, "Level5BG");

		// level5Ground
		const level5Ground = this.add.image(705, 422, "Level5Ground");
		level5Ground.visible = false;

		// layer_1
		const layer_1 = this.add.layer();

		// ground
		const ground = new Ground(this, 638, 635, 108, 55);
		ground.angle = -6;
		layer_1.add(ground);

		// ground_1
		const ground_1 = new Ground(this, 549, 702, 180, 55);
		ground_1.angle = -54;
		layer_1.add(ground_1);

		// ground_2
		const ground_2 = new Ground(this, 485, 767, 243, 55);
		ground_2.angle = -44;
		layer_1.add(ground_2);

		// ground_3
		const ground_3 = new Ground(this, 422, 819, 211, 55);
		ground_3.angle = -36;
		layer_1.add(ground_3);

		// ground_4
		const ground_4 = new Ground(this, 347, 872, 211, 55);
		ground_4.angle = -21;
		layer_1.add(ground_4);

		// ground_5
		const ground_5 = new Ground(this, 241, 900, 211, 55);
		ground_5.angle = -12;
		layer_1.add(ground_5);

		// ground_6
		const ground_6 = new Ground(this, 174, 915, 440, 55);
		ground_6.angle = 0;
		layer_1.add(ground_6);

		// ground_7
		const ground_7 = new Ground(this, 57, 912, 213, 55);
		ground_7.angle = 13;
		layer_1.add(ground_7);

		// ground_8
		const ground_8 = new Ground(this, 748, 645, 135, 55);
		ground_8.scaleX = 1;
		ground_8.scaleY = 1;
		ground_8.angle = 13;
		layer_1.add(ground_8);

		// ground_9
		const ground_9 = new Ground(this, 952, 768, 373, 55);
		ground_9.scaleX = 1;
		ground_9.scaleY = 1;
		ground_9.angle = 37;
		layer_1.add(ground_9);

		// ground_10
		const ground_10 = new Ground(this, 1056, 841, 373, 55);
		ground_10.scaleX = 1;
		ground_10.scaleY = 1;
		ground_10.angle = 33;
		layer_1.add(ground_10);

		// ground_11
		const ground_11 = new Ground(this, 1182, 876, 205, 55);
		ground_11.scaleX = 1;
		ground_11.scaleY = 1;
		ground_11.angle = -16;
		layer_1.add(ground_11);

		// ground_12
		const ground_12 = new Ground(this, 1369, 861, 205, 55);
		ground_12.scaleX = 1;
		ground_12.scaleY = 1;
		ground_12.angle = 3;
		layer_1.add(ground_12);

		// ground_13
		const ground_13 = new Ground(this, 66, 646, 214, 29);
		ground_13.scaleX = 1;
		ground_13.scaleY = 1;
		ground_13.angle = -45.00000000000006;
		layer_1.add(ground_13);

		// ground_14
		const ground_14 = new Ground(this, 237, 560, 214, 29);
		ground_14.scaleX = 1;
		ground_14.scaleY = 1;
		ground_14.angle = -10;
		layer_1.add(ground_14);

		// ground_15
		const ground_15 = new Ground(this, 327, 546, 214, 29);
		ground_15.scaleX = 1;
		ground_15.scaleY = 1;
		ground_15.angle = -4;
		layer_1.add(ground_15);

		// ground_16
		const ground_16 = new Ground(this, 482, 496, 145, 29);
		ground_16.scaleX = 1;
		ground_16.scaleY = 1;
		ground_16.angle = -39;
		layer_1.add(ground_16);

		// ground_17
		const ground_17 = new Ground(this, 530, 424, 63, 29);
		ground_17.scaleX = 1;
		ground_17.scaleY = 1;
		ground_17.angle = 43;
		layer_1.add(ground_17);

		// ground_18
		const ground_18 = new Ground(this, 458, 398, 110, 33);
		ground_18.scaleX = 1;
		ground_18.scaleY = 1;
		ground_18.angle = 10;
		layer_1.add(ground_18);

		// ground_19
		const ground_19 = new Ground(this, 289, 420, 255, 33);
		ground_19.scaleX = 1;
		ground_19.scaleY = 1;
		ground_19.angle = -15;
		layer_1.add(ground_19);

		// ground_20
		const ground_20 = new Ground(this, 92, 448, 255, 33);
		ground_20.scaleX = 1;
		ground_20.scaleY = 1;
		ground_20.angle = 0;
		layer_1.add(ground_20);

		// ground_21
		const ground_21 = new Ground(this, 880, 354, 215, 33);
		ground_21.scaleX = 1;
		ground_21.scaleY = 1;
		ground_21.angle = -42;
		layer_1.add(ground_21);

		// ground_22
		const ground_22 = new Ground(this, 1102, 289, 305, 33);
		ground_22.scaleX = 1;
		ground_22.scaleY = 1;
		ground_22.angle = 0;
		layer_1.add(ground_22);

		// ground_23
		const ground_23 = new Ground(this, 966, 419, 297, 33);
		ground_23.scaleX = 1;
		ground_23.scaleY = 1;
		ground_23.angle = 0;
		layer_1.add(ground_23);

		// ground_24
		const ground_24 = new Ground(this, 1037, 426, 297, 33);
		ground_24.scaleX = 1;
		ground_24.scaleY = 1;
		ground_24.angle = 9;
		layer_1.add(ground_24);

		// ground_25
		const ground_25 = new Ground(this, 1260, 429, 175, 33);
		ground_25.scaleX = 1;
		ground_25.scaleY = 1;
		ground_25.angle = -14;
		layer_1.add(ground_25);

		// ground_26
		const ground_26 = new Ground(this, 1334, 385, 78, 33);
		ground_26.scaleX = 1;
		ground_26.scaleY = 1;
		ground_26.angle = 92;
		layer_1.add(ground_26);

		// ground_27
		const ground_27 = new Ground(this, 1326, 329, 58, 33);
		ground_27.scaleX = 1;
		ground_27.scaleY = 1;
		ground_27.angle = 68;
		layer_1.add(ground_27);

		// ground_28
		const ground_28 = new Ground(this, 1286, 300, 79, 33);
		ground_28.scaleX = 1;
		ground_28.scaleY = 1;
		ground_28.angle = 17;
		layer_1.add(ground_28);

		// ground_29
		const ground_29 = new Ground(this, -45, 347, 1248, 89);
		ground_29.scaleX = 1;
		ground_29.scaleY = 1;
		ground_29.angle = 90;
		layer_1.add(ground_29);

		// ground_32
		const ground_32 = new Ground(this, 1442, 612, 175, 58);
		ground_32.scaleX = 1;
		ground_32.scaleY = 1;
		ground_32.angle = -1;
		layer_1.add(ground_32);

		// ground_33
		const ground_33 = new Ground(this, 1461, 594, 175, 58);
		ground_33.scaleX = 1;
		ground_33.scaleY = 1;
		ground_33.angle = -33;
		layer_1.add(ground_33);

		// ground_34
		const ground_34 = new Ground(this, 1515, 360, 1090, 89);
		ground_34.scaleX = 1;
		ground_34.scaleY = 1;
		ground_34.angle = -90;
		layer_1.add(ground_34);

		// ground_35
		const ground_35 = new Ground(this, 1488, 194, 1090, 89);
		ground_35.scaleX = 1;
		ground_35.scaleY = 1;
		ground_35.angle = -102;
		layer_1.add(ground_35);

		// ground_30
		const ground_30 = new Ground(this, 770, -310, 1722, 95);
		ground_30.scaleX = 1;
		ground_30.scaleY = 1;
		ground_30.angle = 0;
		layer_1.add(ground_30);

		// gate
		const gate = new Gate(this, 1356, 759);
		this.add.existing(gate);

		// puffle
		const puffle = new Puffle(this, 93, 822);
		this.add.existing(puffle);

		// oberry1
		const oberry1 = new oberrySingular(this, 1162, 223);
		this.add.existing(oberry1);

		// exitOver
		const exitOver = this.add.image(1396, 684, "exitOver");
		exitOver.scaleX = 0.9548678780088681;
		exitOver.scaleY = 0.9548678780088681;
		exitOver.visible = false;

		// sprite_2
		const sprite_2 = new key(this, 87, 388);
		this.add.existing(sprite_2);

		// oberry2
		const oberry2 = new oberrySingular(this, 568, 93);
		this.add.existing(oberry2);

		// ice
		const ice = new Ice(this, 328, 109);
		this.add.existing(ice);

		// exitOver_1
		const exitOver_1 = this.add.image(1405, 682, "exitOver");
		exitOver_1.scaleX = 0.9195768513540946;
		exitOver_1.scaleY = 0.9195768513540946;

		// level5FG
		const level5FG = this.add.image(0, 0, "Level5FG");
		level5FG.setOrigin(0, 0);

		// restart
		const restart = new Restart(this, 89, 66);
		this.add.existing(restart);

		// exit
		const exit = new Exit(this, 1476, 45);
		this.add.existing(exit);

		// sprite_1
		const sprite_1 = this.add.sprite(481, 256, "interactive", "interactive0001.png");
		sprite_1.play("interactiveinteractive");

		// ground_29 (prefab fields)
		ground_29.material = "wall";

		// ground_32 (prefab fields)
		ground_32.material = "iceSlick";

		// ground_33 (prefab fields)
		ground_33.material = "iceSlick";

		// ground_34 (prefab fields)
		ground_34.material = "wall";

		// ground_35 (prefab fields)
		ground_35.material = "wall";

		// ground_30 (prefab fields)
		ground_30.material = "wall";

		// puffle (prefab fields)
		puffle.scale = 0.6;

		this.puffle = puffle;

		this.events.emit("scene-awake");
	}

	updateWord(time, delta) {

		WorldStep({ worldId: this.worldId, deltaTime: delta });
		UpdateWorldSprites(this.worldId);
	}


	/* START-USER-CODE */
	update(time, delta) {

		WorldStep({ worldId: this.worldId, deltaTime: delta, subStepCount: 7 });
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
