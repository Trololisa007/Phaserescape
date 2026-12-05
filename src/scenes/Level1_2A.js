
// You can write more code here

/* START OF COMPILED CODE */

import { CreateWorld } from "../box2d/PhaserBox2D.js";
import { SetWorldScale } from "../box2d/PhaserBox2D.js";
import { b2DefaultWorldDef } from "../box2d/PhaserBox2D.js";
import Ground from "./Ground.js";
import Ramp from "./Ramp.js";
import Gate from "./Gate.js";
import Puffle from "./Puffle.js";
import oberrySingular from "./oberrySingular.js";
import key from "./key.js";
import { b2CreateBody } from "../box2d/PhaserBox2D.js";
import { b2DefaultBodyDef } from "../box2d/PhaserBox2D.js";
import { pxmVec2 } from "../box2d/PhaserBox2D.js";
import { AddSpriteToWorld } from "../box2d/PhaserBox2D.js";
import { b2CreateCircleShape } from "../box2d/PhaserBox2D.js";
import { b2DefaultShapeDef } from "../box2d/PhaserBox2D.js";
import { b2Filter } from "../box2d/PhaserBox2D.js";
import { b2Circle } from "../box2d/PhaserBox2D.js";
import { pxm } from "../box2d/PhaserBox2D.js";
import { b2Vec2 } from "../box2d/PhaserBox2D.js";
import Restart from "./Restart.js";
import Exit from "./Exit.js";
import { WorldStep } from "../box2d/PhaserBox2D.js";
import { UpdateWorldSprites } from "../box2d/PhaserBox2D.js";
import { b2WorldId } from "../box2d/PhaserBox2D.js";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Level1_2A extends Phaser.Scene {

	constructor() {
		super("Level1_2A");

		/** @type {Ramp} */
		this.ramp;
		/** @type {Puffle} */
		this.puffle;
		/** @type {b2ShapeId} */
		this.shape;
		/** @type {b2BodyId} */
		this.jointBody;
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
			enableSleep: false
		}});
		this.worldId = world.worldId;

		// level1ReverseBG
		const level1ReverseBG = this.add.image(0, 0, "Level1ReverseBG");
		level1ReverseBG.setOrigin(0, 0);

		// level1ReverseGND
		const level1ReverseGND = this.add.image(0, 0, "Level1ReverseGND");
		level1ReverseGND.setOrigin(0, 0);
		level1ReverseGND.visible = false;

		// layer_1
		const layer_1 = this.add.layer();

		// ground
		const ground = new Ground(this, 1629, 306, 1232, 80);
		layer_1.add(ground);

		// ground_3
		const ground_3 = new Ground(this, -32, 388, 1696, 64);
		ground_3.angle = -90;
		layer_1.add(ground_3);

		// ground_4
		const ground_4 = new Ground(this, 1552, 420, 1696, 64);
		ground_4.angle = -90;
		layer_1.add(ground_4);

		// ground_5
		const ground_5 = new Ground(this, 362, 561, 816, 64);
		layer_1.add(ground_5);

		// ground_8
		const ground_8 = new Ground(this, 624, 897, 1072, 64);
		layer_1.add(ground_8);

		// ground_10
		const ground_10 = new Ground(this, 199, 879, 592, 64);
		ground_10.angle = 6;
		layer_1.add(ground_10);

		// ground_11
		const ground_11 = new Ground(this, 815, 855, 150, 16);
		ground_11.angle = -32.00000000000006;
		layer_1.add(ground_11);

		// ground_13
		const ground_13 = new Ground(this, 969, 856, 176, 64);
		layer_1.add(ground_13);

		// ground_14
		const ground_14 = new Ground(this, 1467, 625, 176, 67);
		layer_1.add(ground_14);

		// ground_15
		const ground_15 = new Ground(this, 1036, 303, 119, 64);
		ground_15.angle = 18;
		layer_1.add(ground_15);

		// ground_12
		const ground_12 = new Ground(this, 1122, 863, 176, 14);
		ground_12.angle = 33;
		layer_1.add(ground_12);

		// ground_1
		const ground_1 = new Ground(this, 428, 308, 209, 64);
		layer_1.add(ground_1);

		// ground_2
		const ground_2 = new Ground(this, 1341, 882, 674, 69);
		layer_1.add(ground_2);

		// ground_6
		const ground_6 = new Ground(this, 1440, 669, 176, 67);
		layer_1.add(ground_6);

		// rampMid_1
		const rampMid_1 = this.add.image(443, 849, "rampMid");
		rampMid_1.angle = -34;
		rampMid_1.visible = false;

		// ramp
		const ramp = new Ramp(this, 962, 812);
		this.add.existing(ramp);
		ramp.scaleX = 1.0749031453417137;
		ramp.scaleY = 1.0433343833098792;
		ramp.angle = -180;

		// symbol_3
		const symbol_3 = this.add.image(840, 844, "Symbol 3");
		symbol_3.scaleX = 0.65;
		symbol_3.scaleY = 0.65;
		symbol_3.angle = 146;

		// gate
		const gate = new Gate(this, 1370, 809);
		this.add.existing(gate);
		gate.scaleX = 0.8193003772185193;
		gate.scaleY = 0.7724672162369035;

		// puffle
		const puffle = new Puffle(this, 1422, 188);
		this.add.existing(puffle);

		// oberry1
		const oberry1 = new oberrySingular(this, 412, 211);
		this.add.existing(oberry1);

		// exitOver
		const exitOver = this.add.image(1413, 747, "exitOver");
		exitOver.scaleX = 0.8443923894725743;
		exitOver.scaleY = 0.8443923894725743;

		// sprite_2
		const sprite_2 = new key(this, 84, 773);
		this.add.existing(sprite_2);

		// oberry2
		const oberry2 = new oberrySingular(this, 1419, 511);
		this.add.existing(oberry2);

		// joint
		const joint = this.add.ellipse(898, 811, 128, 128);
		joint.scaleX = 0.11252039644799927;
		joint.scaleY = 0.11252039644799927;
		joint.visible = false;
		joint.isFilled = true;

		// jointBody
		const jointBody = b2CreateBody(this.worldId, { 
			...b2DefaultBodyDef(), 
			position: pxmVec2(898, -811)
		});

		// add jointBody to joint
		AddSpriteToWorld(this.worldId, joint, { bodyId: jointBody });

		// shape
		const shape = b2CreateCircleShape(jointBody, { 
			...b2DefaultShapeDef(), 
			filter: { 
				categoryBits: 1, 
				maskBits: 4294967293, 
				groupIndex: 0
			}
		}, new b2Circle(new b2Vec2(pxm(0), pxm(0)), pxm(4)));

		// level1ReverseFG
		const level1ReverseFG = this.add.image(0, 0, "Level1ReverseFG");
		level1ReverseFG.setOrigin(0, 0);

		// restart
		const restart = new Restart(this, 83, 59);
		this.add.existing(restart);

		// exit
		const exit = new Exit(this, 1471, 50);
		this.add.existing(exit);

		// ground_3 (prefab fields)
		ground_3.material = "wall";

		// ground_4 (prefab fields)
		ground_4.material = "snow";

		// ramp (prefab fields)
		ramp.jointBody = jointBody;

		// puffle (prefab fields)
		puffle.scale = 0.8;

		this.ramp = ramp;
		this.puffle = puffle;
		this.shape = shape;
		this.jointBody = jointBody;

		this.events.emit("scene-awake");
	}

	updateWord(time, delta) {

		WorldStep({ worldId: this.worldId, deltaTime: delta });
		UpdateWorldSprites(this.worldId);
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
