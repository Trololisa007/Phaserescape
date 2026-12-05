
// You can write more code here

/* START OF COMPILED CODE */

import MouseJointListener from "../components/MouseJointListener.js";
import { b2Body_GetPosition, b2Body_GetRotation, b2CreateBody, b2Rot_GetAngle } from "../box2d/PhaserBox2D.js";
import { b2DefaultBodyDef } from "../box2d/PhaserBox2D.js";
import { b2BodyType } from "../box2d/PhaserBox2D.js";
import { pxmVec2 } from "../box2d/PhaserBox2D.js";
import { AddSpriteToWorld } from "../box2d/PhaserBox2D.js";
import { b2CreateCircleShape } from "../box2d/PhaserBox2D.js";
import { b2DefaultShapeDef } from "../box2d/PhaserBox2D.js";
import { b2Filter } from "../box2d/PhaserBox2D.js";
import { b2Circle } from "../box2d/PhaserBox2D.js";
import { pxm } from "../box2d/PhaserBox2D.js";
import { b2Vec2 } from "../box2d/PhaserBox2D.js";
/* START-USER-IMPORTS */
import { b2Body_GetAngularVelocity } from "../box2d/PhaserBox2D.js";
import { b2Body_GetLinearVelocity } from "../box2d/PhaserBox2D.js";
import { b2Body_ApplyTorque } from "../box2d/PhaserBox2D.js";
import { b2Body_SetAngularVelocity } from "../box2d/PhaserBox2D.js";
import { b2Shape_GetCircle } from "../box2d/PhaserBox2D.js";
import { b2Shape_SetCircle } from "../box2d/PhaserBox2D.js";
import { GetWorldScale } from "../box2d/PhaserBox2D.js";
import { b2Shape_GetDensity } from "../box2d/PhaserBox2D.js";
import { b2Shape_SetDensity } from "../box2d/PhaserBox2D.js";
import { b2Body_ApplyMassFromShapes } from "../box2d/PhaserBox2D.js";
import { b2Body_GetMass } from "../box2d/PhaserBox2D.js";
import { b2Body_SetTransform } from "../box2d/PhaserBox2D.js";
import { mpx } from "../box2d/PhaserBox2D.js";

/* END-USER-IMPORTS */

export default class Puffle extends Phaser.GameObjects.Image {

	constructor(scene, x, y, texture, frame, xargs) {
		super(scene, x ?? 0, y ?? 0, texture || "ball", frame);

		this.setInteractive(new Phaser.Geom.Circle(64.5, 65, 64.5), Phaser.Geom.Circle.Contains);

		// physicsBody
		const physicsBody = b2CreateBody(this.scene.worldId, { 
			...b2DefaultBodyDef(), 
			type: b2BodyType.b2_dynamicBody, 
			position: pxmVec2(this.x, -this.y), 
			sleepThreshold: -1, 
			isAwake: true
		});

		// add physicsBody to this
		AddSpriteToWorld(this.scene.worldId, this, { bodyId: physicsBody });

		// shape
		const shape = b2CreateCircleShape(physicsBody, { 
			...b2DefaultShapeDef(), 
			friction: 1.5, 
			restitution: 0.2, 
			density: 3, 
			filter: { 
				categoryBits: 2, 
				maskBits: 4294967295, 
				groupIndex: -1
			}
		}, new b2Circle(new b2Vec2(pxm(0), pxm(0)), pxm(64.5)));

		// this (components)
		new MouseJointListener(this);

		this.shape = shape;
		this.physicsBody = physicsBody;

		/* START-USER-CTR-CODE */
		this.radius = b2Shape_GetCircle(physicsBody).radius
		this.density = b2Shape_GetDensity(physicsBody)
		this.cursors = this.scene.input.keyboard.createCursorKeys()
		this.keyD = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
		this.keyA = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
		this.MAX_ANGULAR_VELOCITY = 16 //* b2GetLengthUnitsPerMeter()
		this.TORQUE_PER_UPDATE = 160*1.25 //* (b2GetLengthUnitsPerMeter() **2)
		this.isActivelyRolling = false

		this.SCALE = 0.8
		this.scene.events.on(Phaser.Scenes.Events.UPDATE, this.update, this);
		this.once(Phaser.GameObjects.Events.DESTROY, () => {
			this.scene.events.off(Phaser.Scenes.Events.UPDATE, this.update, this);
		});

		this.puffleRotationOffset = 0
		this.puffleAnims = this.scene.add.sprite(this.x, this.y, "PurpleSprites", "purple0001.png");
		this.puffleAnims.play('PurpleIdle')
		// AddSpriteToWorld(this.scene.worldId, this.puffleAnims, { bodyId: physicsBody });
		this.scene.events.on(Phaser.Scenes.Events.POST_UPDATE, this.updatePufflePosition, this)
		this.scene.events.once("scene-awake", () => {
			this.scene.events.on("collect-item",this.playShinyAnim,this)
		})
		this.once(Phaser.Scenes.Events.DESTROY, () => { 
			this.scene.events.off("collect-item",this.playShinyAnim,this)
		})
		this.updateScale()



		/* END-USER-CTR-CODE */
	}

	/** @type {b2ShapeId} */
	shape;
	/** @type {b2BodyId} */
	physicsBody;
	/** @type {number} */
	scale = 0.8;

	/* START-USER-CODE */
	updatePufflePosition() {
		const pos = b2Body_GetPosition(this.physicsBody)
		this.puffleAnims.setPosition(mpx(pos.x), mpx(-pos.y))
	}

	playShinyAnim() {
		this.puffleAnims.play('PurpleShiny')
		this.puffleAnims.chain('PurpleIdle')
	}

	updateScale(scale = this.scale) {
		this.SCALE = scale
		const circle = new b2Circle(new b2Vec2(0,0), this.radius*this.SCALE)
		b2Shape_SetCircle(this.physicsBody, circle)
		this.setScale(this.SCALE, this.SCALE)
		this.puffleAnims.setScale(this.SCALE*0.4, this.SCALE*0.4)
		// b2Shape_SetDensity(this.physicsBody, this.density)
		// b2Shape_SetDensity(this.physicsBody, this.density * (this.SCALE))
		// b2Shape_SetDensity(this.physicsBody, this.density * (this.SCALE**2))
		b2Body_ApplyMassFromShapes(this.physicsBody)

	}

	update() {
		// console.log(time)
		if (!this.physicsBody) {
			return
		}
		var vel = NaN;
		// this.puffleAnims.setRotation(-b2Rot_GetAngle(this.physicsBody))
		// const pos = b2Body_GetPosition(this.physicsBody)
		// this.puffleAnims.setPosition(mpx(pos.x), mpx(-pos.y))
		
		// this.updateAnimationState();
		// x = this.__body.GetPosition().x * Simulation.WORLD_RATIO;
		// y = this.__body.GetPosition().y * Simulation.WORLD_RATIO;
		this.rotation = this.rot / (Math.PI * 2) * 360;
		this.rotation %= 360;
		var leftDown = this.cursors.left.isDown || this.keyA.isDown;
		var rightDown = this.cursors.right.isDown || this.keyD.isDown;
		var keyDown = leftDown || rightDown;
		if(keyDown){
			// console.log("right: %s, left: %s", rightDown, leftDown, time, b2Body_GetMass(this.physicsBody))

		}

		const bodyId = this.physicsBody;
		if(keyDown)
		{
			this.isActivelyRolling = true;
			var lin = b2Body_GetLinearVelocity(bodyId)
			var mag = Math.hypot(lin.x, lin.y)
			if(mag<0.001){
				console.log(mag)

			}
			if(leftDown && b2Body_GetAngularVelocity(bodyId) < this.MAX_ANGULAR_VELOCITY) {
				b2Body_ApplyTorque(bodyId,this.TORQUE_PER_UPDATE);
				this.puffleAnims.flipX = true
				// this.physicsBody.scaleX = 1;
			}
			if(rightDown && b2Body_GetAngularVelocity(bodyId) > -this.MAX_ANGULAR_VELOCITY) {
				b2Body_ApplyTorque(bodyId,-this.TORQUE_PER_UPDATE);
				this.puffleAnims.flipX = false
				// this.puffleColors.scaleX = -1;
				// this.physicsBody.scaleX = -1;
			}
			const pRot = b2Body_GetAngularVelocity(bodyId)*2*Math.PI/180 + this.puffleRotationOffset
			this.puffleAnims.setRotation(-pRot)
			// this.puffleColors.rotation = this.__body.GetAngularVelocity() * 2 + this.__puffleRotationOffset;
		}
		else
		{
			this.isActivelyRolling = false;
			if(this.puffleAnims.rotation > this.puffleRotationOffset) {
				this.puffleAnims.setAngle(this.puffleAnims.angle-2)
				// this.puffleAnims.rotation -= 2;
			}
			if(this.puffleAnims.rotation < this.puffleRotationOffset) {
				this.puffleAnims.setAngle(this.puffleAnims.angle+2)
			// this.puffleAnims.rotation += 2;
			}
			const linear = b2Body_GetLinearVelocity(bodyId)
			vel = Math.max(0.5,Math.min(1,Math.min(Math.abs(b2Body_GetAngularVelocity(bodyId)),Math.abs(Math.hypot(linear.x, linear.y)))));
			b2Body_SetAngularVelocity(bodyId, b2Body_GetAngularVelocity(bodyId) * vel)
			// _loc4_ = Math.max(0.5,Math.min(1,Math.min(Math.abs(this.__body.GetAngularVelocity()),Math.abs(this.__body.GetLinearVelocity().Length()))));
            // this.__body.SetAngularVelocity(this.__body.GetAngularVelocity() * _loc4_);

		}
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
