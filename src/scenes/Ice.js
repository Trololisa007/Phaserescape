
// You can write more code here

/* START OF COMPILED CODE */

import MouseJointListener from "../components/MouseJointListener.js";
import { b2CreateBody } from "../box2d/PhaserBox2D.js";
import { b2DefaultBodyDef } from "../box2d/PhaserBox2D.js";
import { b2BodyType } from "../box2d/PhaserBox2D.js";
import { pxmVec2 } from "../box2d/PhaserBox2D.js";
import { AddSpriteToWorld } from "../box2d/PhaserBox2D.js";
import { b2CreatePolygonShape } from "../box2d/PhaserBox2D.js";
import { b2DefaultShapeDef } from "../box2d/PhaserBox2D.js";
import { b2Filter } from "../box2d/PhaserBox2D.js";
import { pxm } from "../box2d/PhaserBox2D.js";
import { b2Vec2 } from "../box2d/PhaserBox2D.js";
import { b2ComputeHull } from "../box2d/PhaserBox2D.js";
import { b2MakePolygon } from "../box2d/PhaserBox2D.js";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Ice extends Phaser.GameObjects.Image {

	constructor(scene, x, y, texture, frame, xargs) {
		super(scene, x ?? 0, y ?? 0, texture || "ice", frame);

		this.setInteractive(this.scene.input.makePixelPerfect());

		// physicsBody
		const physicsBody = b2CreateBody(this.scene.worldId, { 
			...b2DefaultBodyDef(), 
			type: b2BodyType.b2_dynamicBody, 
			position: pxmVec2(this.x, -this.y), 
			isBullet: true
		});

		// add physicsBody to this
		AddSpriteToWorld(this.scene.worldId, this, { bodyId: physicsBody });

		// shape
		const shape = b2CreatePolygonShape(physicsBody, { 
			...b2DefaultShapeDef(), 
			friction: 1.5, 
			restitution: 0, 
			density: 10, 
			filter: { 
				categoryBits: 4, 
				maskBits: 7, 
				groupIndex: 0
			}
		}, b2MakePolygon(b2ComputeHull([new b2Vec2(pxm(3), pxm(-83)), new b2Vec2(pxm(35), pxm(82)), new b2Vec2(pxm(-35), pxm(72))], 3), pxm(0)));

		// this (components)
		new MouseJointListener(this);

		this.shape = shape;
		this.physicsBody = physicsBody;

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	/** @type {b2ShapeId} */
	shape;
	/** @type {b2BodyId} */
	physicsBody;

	/* START-USER-CODE */

	// Write your code here.

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
