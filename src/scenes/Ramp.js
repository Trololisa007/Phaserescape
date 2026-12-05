
// You can write more code here

/* START OF COMPILED CODE */

import MouseJointListener from "../components/MouseJointListener.js";
import { b2Body_GetTransform, b2Body_SetTransform, b2CreateBody, b2MakeRot, b2Rot } from "../box2d/PhaserBox2D.js";
import { b2DefaultBodyDef } from "../box2d/PhaserBox2D.js";
import { b2BodyType } from "../box2d/PhaserBox2D.js";
import { pxmVec2 } from "../box2d/PhaserBox2D.js";
import { AddSpriteToWorld } from "../box2d/PhaserBox2D.js";
import { b2CreatePolygonShape } from "../box2d/PhaserBox2D.js";
import { b2DefaultShapeDef } from "../box2d/PhaserBox2D.js";
import { b2Filter } from "../box2d/PhaserBox2D.js";
import { pxm } from "../box2d/PhaserBox2D.js";
import { b2MakeBox } from "../box2d/PhaserBox2D.js";
/* START-USER-IMPORTS */
import { b2DefaultRevoluteJointDef } from "../box2d/PhaserBox2D.js";
import { b2CreateRevoluteJoint } from "../box2d/PhaserBox2D.js";
// import { b2MakeRot } from "../box2d/PhaserBox2D.js";

/* END-USER-IMPORTS */

export default class Ramp extends Phaser.GameObjects.Image {

	constructor(scene, x, y, texture, frame, xargs) {
		super(scene, x ?? 0, y ?? 0, texture || "rampMid", frame);

		this.setInteractive(this.scene.input.makePixelPerfect());
		this.scaleX = 1.0749031453417137;
		this.scaleY = 1.0433343833098792;

		// physicsBody
		const physicsBody = b2CreateBody(this.scene.worldId, { 
			...b2DefaultBodyDef(), 
			type: b2BodyType.b2_dynamicBody, 
			position: pxmVec2(this.x, -this.y)
		});

		// add physicsBody to this
		AddSpriteToWorld(this.scene.worldId, this, { bodyId: physicsBody });

		// shape
		const shape = b2CreatePolygonShape(physicsBody, { 
			...b2DefaultShapeDef(), 
			customColor: 5811817, 
			filter: { 
				categoryBits: 4, 
				maskBits: 4294967295, 
				groupIndex: 0
			}
		}, b2MakeBox(pxm(75.16), pxm(8.04)));

		// this (components)
		new MouseJointListener(this);

		this.shape = shape;
		this.physicsBody = physicsBody;

		/* START-USER-CTR-CODE */
		this.scene.events.once("scene-awake", this.createJoint, this);
		// this.once(Phaser.Scenes.Events.PRE_UPDATE, () => {
			

		// })
		

		/* END-USER-CTR-CODE */
	}

	/** @type {b2ShapeId} */
	shape;
	/** @type {b2BodyId} */
	physicsBody;
	/** @type {Phaser.GameObjects.GameObject} */
	jointBody;
	/** @type {Phaser.GameObjects.GameObject} */
	jointShape;

	/* START-USER-CODE */

	// Write your code here.

	createJoint() {
		/* START-USER-CTR-CODE */
		const pos = b2Body_GetTransform(this.physicsBody)
		b2Body_SetTransform(this.physicsBody, pos.p, b2MakeRot(Phaser.Math.DegToRad(this.angle)))

		const jointDef = b2DefaultRevoluteJointDef();
		jointDef.bodyIdA = this.physicsBody;
		jointDef.bodyIdB = this.jointBody;
		jointDef.localAnchorA = { x: 1.1, y: 0 };
		jointDef.localAnchorB = { x: 0, y: 0 };
		// jointDef.collideConnected = false;
		jointDef.maxMotorTorque = 1000
		jointDef.enableMotor = true
		jointDef.hertz = 60
		jointDef.dampingRatio=1
		// jointDef.enableSpring = true
		const jointId = b2CreateRevoluteJoint(this.scene.worldId, jointDef)
		this.jointId = jointId
		


		/* END-USER-CTR-CODE */
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
