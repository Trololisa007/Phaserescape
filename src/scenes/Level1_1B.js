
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

export default class Level1_1B extends Phaser.Scene {

	constructor() {
		super("Level1_1B");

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

		// level1ChallengeBG
		const level1ChallengeBG = this.add.image(0, 0, "Level1ChallengeBG");
		level1ChallengeBG.setOrigin(0, 0);

		// level1ChallengeCollision
		const level1ChallengeCollision = this.add.image(0, 0, "Level1ChallengeCollision");
		level1ChallengeCollision.setOrigin(0, 0);
		level1ChallengeCollision.visible = false;

		// layer_1
		const layer_1 = this.add.layer();
		layer_1.visible = false;

		// ground
		const ground = new Ground(this, 592, 308, 1232, 80);
		layer_1.add(ground);

		// ground_1
		const ground_1 = new Ground(this, 818, 270, 368, 64);
		ground_1.angle = -11;
		layer_1.add(ground_1);

		// ground_2
		const ground_2 = new Ground(this, 1097, 269, 240, 64);
		ground_2.angle = 17;
		layer_1.add(ground_2);

		// ground_3
		const ground_3 = new Ground(this, -32, 388, 1696, 64);
		ground_3.angle = -90;
		layer_1.add(ground_3);

		// ground_4
		const ground_4 = new Ground(this, 1552, 420, 1696, 64);
		ground_4.angle = -90;
		layer_1.add(ground_4);

		// ground_5
		const ground_5 = new Ground(this, 1265, 561, 816, 64);
		layer_1.add(ground_5);

		// ground_6
		const ground_6 = new Ground(this, 972, 530, 192, 16);
		ground_6.angle = -8;
		layer_1.add(ground_6);

		// ground_7
		const ground_7 = new Ground(this, 1150, 531, 208, 16);
		ground_7.angle = 9;
		layer_1.add(ground_7);

		// ground_8
		const ground_8 = new Ground(this, 624, 897, 1072, 64);
		layer_1.add(ground_8);

		// ground_9
		const ground_9 = new Ground(this, 1168, 897, 1072, 64);
		ground_9.angle = -6;
		layer_1.add(ground_9);

		// ground_10
		const ground_10 = new Ground(this, 192, 884, 592, 64);
		layer_1.add(ground_10);

		// ground_11
		const ground_11 = new Ground(this, 409, 855, 150, 16);
		ground_11.angle = -32.00000000000006;
		layer_1.add(ground_11);

		// ground_13
		const ground_13 = new Ground(this, 560, 852, 176, 64);
		layer_1.add(ground_13);

		// ground_14
		const ground_14 = new Ground(this, 53, 555, 176, 67);
		layer_1.add(ground_14);

		// ground_15
		const ground_15 = new Ground(this, 1246, 305, 192, 64);
		ground_15.angle = 3;
		layer_1.add(ground_15);

		// ground_12
		const ground_12 = new Ground(this, 714, 853, 176, 14);
		ground_12.angle = 30;
		layer_1.add(ground_12);

		// RampExample
		const rampExample = this.add.sprite(333, 679, "RampExample", "Symbol 15840001.png");
		rampExample.scaleX = 0.6201078482376692;
		rampExample.scaleY = 0.6201078482376692;
		rampExample.angle = 8;
		rampExample.play({"key":"Symbol","frameRate":90,"repeatDelay":1500});

		// sprite_1
		const sprite_1 = this.add.sprite(531, 151, "2");
		sprite_1.scaleX = 0.45999045763456825;
		sprite_1.scaleY = 0.45999045763456825;
		sprite_1.play({"key":"inputExample","frameRate":2});

		// rampMid_1
		const rampMid_1 = this.add.image(443, 849, "rampMid");
		rampMid_1.angle = -34;
		rampMid_1.visible = false;

		// ramp
		const ramp = new Ramp(this, 557, 810);
		this.add.existing(ramp);

		// symbol_3
		const symbol_3 = this.add.image(686, 844, "Symbol 3");
		symbol_3.scaleX = 0.65;
		symbol_3.scaleY = 0.65;
		symbol_3.angle = 30;

		// gate
		const gate = new Gate(this, 1346, 780);
		this.add.existing(gate);

		// puffle
		const puffle = new Puffle(this, 114, 181);
		this.add.existing(puffle);

		// oberry1
		const oberry1 = new oberrySingular(this, 1192, 211);
		this.add.existing(oberry1);

		// exitOver
		const exitOver = this.add.image(1398, 710, "exitOver");
		exitOver.scaleX = 0.9548678780088681;
		exitOver.scaleY = 0.9548678780088681;

		// _1foreground
		this.add.image(753, 500, "1foreground");

		// sprite_2
		const sprite_2 = new key(this, 84, 800);
		this.add.existing(sprite_2);

		// oberry2
		const oberry2 = new oberrySingular(this, 66, 469);
		this.add.existing(oberry2);

		// joint
		const joint = this.add.ellipse(622, 811, 128, 128);
		joint.scaleX = 0.11252039644799927;
		joint.scaleY = 0.11252039644799927;
		joint.visible = false;
		joint.isFilled = true;

		// jointBody
		const jointBody = b2CreateBody(this.worldId, { 
			...b2DefaultBodyDef(), 
			position: pxmVec2(622, -811)
		});

		// add jointBody to joint
		AddSpriteToWorld(this.worldId, joint, { bodyId: jointBody });

		// shape
		const shape = b2CreateCircleShape(jointBody, { 
			...b2DefaultShapeDef()
		}, new b2Circle(new b2Vec2(pxm(0), pxm(0)), pxm(4)));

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

		WorldStep({ worldId: this.worldId, deltaTime: delta, subStepCount: 6 });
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
