
// You can write more code here

/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
import { b2Body_Disable, b2Body_Enable, b2Body_GetPosition, b2Body_GetShapeCount, b2Body_GetShapes, b2Body_GetTransform, b2Body_SetAwake, b2Body_SetTransform, b2BodyId, b2MakeBox, b2Shape_GetFilter, b2Shape_SetFilter, b2ShapeId, b2World_SetCustomFilterCallback, WorldStep, b2Vec2, b2Body_SetAngularVelocity, b2Body_GetAngularVelocity, b2Body_SetFixedRotation, b2Body_SetLinearDamping, b2Body_SetAngularDamping, b2Shape_GetAABB, b2DestroyBody, b2Rot, b2GetShape, b2Body_GetWorldCenterOfMass, b2Add } from "../box2d/PhaserBox2D.js";
import { b2CreatePolygonShape } from "../box2d/PhaserBox2D.js";
// import { b2MakeBox } from "../box2d/PhaserBox2D.js";
import { b2DefaultShapeDef } from "../box2d/PhaserBox2D.js";
import { pxm} from "../box2d/PhaserBox2D.js";
import { b2Body_SetType } from "../box2d/PhaserBox2D.js";
import { b2BodyType } from "../box2d/PhaserBox2D.js";
import { CreateMouseJoint } from "../box2d/PhaserBox2D.js";
import { b2Joint_IsValid } from "../box2d/PhaserBox2D.js";
import { b2MouseJoint_SetTarget } from "../box2d/PhaserBox2D.js";
import { pxmVec2 } from "../box2d/PhaserBox2D.js";
import { CreateCircle } from "../box2d/PhaserBox2D.js";
import { STATIC } from "../box2d/PhaserBox2D.js";
import { b2DestroyJoint } from "../box2d/PhaserBox2D.js";
import { b2ResetProxy } from "../box2d/PhaserBox2D.js";
import { b2GetWorldLocked } from "../box2d/PhaserBox2D.js";
import { b2Sub } from "../box2d/PhaserBox2D.js";
// import { b2Body_SetLinearDamping } from "../box2d/PhaserBox2D.js";
// import { b2Body_SetAngularDamping } from "../box2d/PhaserBox2D.js";


/* END-USER-IMPORTS */

export default class MouseJointListener {

	constructor(gameObject) {
		this.gameObject = gameObject;
		gameObject["__MouseJointListener"] = this;

		/* START-USER-CTR-CODE */
		const mouseBody = CreateCircle({ worldId: this.gameObject.scene.worldId, type: STATIC, radius: 0.3, filter: {maskBits: 0, categoryBits: 0}});
        if (mouseBody.shapeId) {
            const filter = b2Shape_GetFilter(mouseBody.shapeId);
            filter.categoryBits = 0;
            filter.maskBits = 0;
            b2Shape_SetFilter(mouseBody.shapeId, filter);
        }
        this.mouseBody = mouseBody
		this.gameObject.scene.events.once("scene-awake", this.createListeners, this);
        this.mouseDownInScene = false
		/* END-USER-CTR-CODE */
	}

	/** @returns {MouseJointListener} */
	static getComponent(gameObject) {
		return gameObject["__MouseJointListener"];
	}


	/* START-USER-CODE */
	createListeners() {
        // this.gameObject.scene.input.on("pointerdown", this.createMouseListener, this.gameObject)
        let mouseJoint = null;

        this.gameObject.on('pointerdown', pointer => {
            if (this.mouseDownInScene){return}
            this.mouseDownInScene = true
            
            let pBodyId = this.gameObject.physicsBody
            let pShapeId = this.gameObject.shape
            
            // b2Body_Disable(pBodyId)
            this.storedFilterData = b2Shape_GetFilter(pShapeId)
            let newfilter = {
                categoryBits: this.storedFilterData.categoryBits,
                maskBits: this.storedFilterData.maskBits,
                groupIndex: this.storedFilterData.groupIndex
            }
            let intMask = newfilter.maskBits ^ 0x2 // xor with puffle collision category 4294967295 4294967293
            newfilter.maskBits = intMask >>> 0 // convert back to unsigned int
            b2Shape_SetFilter(pShapeId, newfilter)
            const worldId = this.gameObject.scene.worldId
            // b2Body_Enable(pBodyId)

            const bodyCenter = b2Body_GetWorldCenterOfMass(pBodyId)
            const ptPos = pxmVec2(pointer.worldX, -pointer.worldY)
            const dif = b2Sub(bodyCenter, ptPos)
            
            mouseJoint = CreateMouseJoint({ worldId: this.gameObject.scene.worldId,
                bodyIdA: this.mouseBody.bodyId,
                bodyIdB: this.gameObject.physicsBody,
                collideConnected: false,
                maxForce: 10300,
                hertz: 100,
                dampingRatio: 0.9,
                target: b2Add(pxmVec2(pointer.worldX, -pointer.worldY),dif) 
            });
            this.gameObject.setAlpha(0.5)
            console.log('created', mouseJoint.jointId);
            b2Body_SetAngularDamping(pBodyId, 20)
                b2Body_SetLinearDamping(pBodyId, 20)
            
        })

        this.gameObject.scene.input.on('pointermove', pointer => {

            if (mouseJoint && b2Joint_IsValid(mouseJoint.jointId))
                {
                    const xf = b2Body_GetTransform(this.mouseBody.bodyId);

                    //  Optional, but a much better 'feel'
                    b2Body_SetTransform(this.mouseBody.bodyId, pxmVec2(pointer.worldX, -pointer.worldY), xf.q);

                    b2MouseJoint_SetTarget(mouseJoint.jointId, pxmVec2(pointer.worldX, -pointer.worldY));

                // var bodyCenterDiff = new b2Vec2(Math.abs(Main.instance.mouseX / Simulation.WORLD_RATIO - this.__targetFixture.GetBody().GetWorldCenter().x),Math.abs(Main.instance.mouseY / Simulation.WORLD_RATIO - this.__targetFixture.GetBody().GetWorldCenter().y));
                // bodyCenterDiff.x /= (b2Shape_GetAABB(this.shape).GetExtents().x + this.__targetFixture.GetAABB().GetExtents().y) / 2;
                // bodyCenterDiff.y /= (this.__targetFixture.GetAABB().GetExtents().x + this.__targetFixture.GetAABB().GetExtents().y) / 2;

                // this.__targetFixture.GetBody().SetLinearDamping(bodyCenterDiff.LengthSquared() * 100);
                // this.__targetFixture.GetBody().SetAngularDamping(100 - bodyCenterDiff.Length() * 2);
            }

        });

        this.gameObject.scene.input.on('pointerup', pointer => {
            if (!this.mouseDownInScene){return}

            if (mouseJoint)
            {
                this.mouseDownInScene=false
                let pBodyId = this.gameObject.physicsBody
                let pShapeId = this.gameObject.shape
                this.storedFilterData = b2Shape_GetFilter(pShapeId)

                // YOU MUST create completely new filter - filter is not updated if you mutate the original filter.
                let newfilter = {
                    categoryBits: this.storedFilterData.categoryBits,
                    maskBits: this.storedFilterData.maskBits,
                    groupIndex: this.storedFilterData.groupIndex
                }
                let intMask = newfilter.maskBits ^ 0x2 // xor with puffle collision category 4294967295 4294967293
                newfilter.maskBits = intMask >>> 0 // convert back to unsigned int
                b2Shape_SetFilter(pShapeId, newfilter)

                b2DestroyJoint(mouseJoint.jointId);
                b2Body_SetTransform(this.mouseBody.bodyId, new b2Vec2(0,0), new b2Rot(0,0))
                mouseJoint = null;
                console.log('destroyed');
                this.gameObject.setAlpha(1)
                b2Body_SetAngularDamping(pBodyId, 0)
                b2Body_SetLinearDamping(pBodyId, 0)
            }

        });

	}

	createMouseListener() {

        this.storedFilterData = b2Shape_GetFilter(this.shape)
        this.storedBodyCoords = b2Body_GetTransform(this.body)
        console.log(b2Shape_GetFilter(this.shape))
        const pos = b2Body_GetPosition(this.body)
        const puffle = this.scene.puffle.ball
        const ball_pos = b2Body_GetPosition(puffle)
        // const ballW = b2Body_GetAngularVelocity(puffle)


        var newfilter = {
            categoryBits: this.storedFilterData.categoryBits,
            maskBits: this.storedFilterData.maskBits,
            groupIndex: this.storedFilterData.groupIndex
        }
        const intMask = newfilter.maskBits ^ 0x2 // xor with puffle collision category 4294967295 4294967293
        newfilter.maskBits = intMask >>> 0 // convert back to unsigned int
        b2Shape_SetFilter(this.shape, newfilter)
        const oldx = this.x
        const oldy = this.y
        // b2Body_SetTransform(this.body, new b2Vec2(0,0), this.storedBodyCoords.q)
        this.x = oldx
        this.y=oldy
        // WorldStep({ worldId: this.scene.worldId, deltaTime: 1 });
        b2Body_SetTransform(this.body, this.storedBodyCoords.p, this.storedBodyCoords.q)
        console.log(this.storedBodyCoords)
        // b2Body_Disable(this.body)
        // b2Body_SetType(this.body, b2BodyType.b2_staticBody)
        b2Shape_SetFilter(this.shape, newfilter)

        // restore ball and object posititon
        b2Body_SetTransform(this.body, new b2Vec2(pos.x,pos.y), this.storedBodyCoords.q)
        // b2Body_SetTransform(puffle, new b2Vec2(ball_pos.x, ball_pos.y))
        // // b2Body_SetAngularVelocity(puffle, ballW)




        // var bodyCenter = new b2Vec2(Math.abs(Main.instance.mouseX / Simulation.WORLD_RATIO - this.__targetFixture.GetBody().GetWorldCenter().x),Math.abs(Main.instance.mouseY / Simulation.WORLD_RATIO - this.__targetFixture.GetBody().GetWorldCenter().y));
        // bodyCenter.x /= (b2Shape_GetAABB(this.shape).GetExtents().x + this.__targetFixture.GetAABB().GetExtents().y) / 2;
        // bodyCenter.y /= (this.__targetFixture.GetAABB().GetExtents().x + this.__targetFixture.GetAABB().GetExtents().y) / 2;
        // this.__targetFixture.GetBody().SetLinearDamping(bodyCenter.LengthSquared() * 100);
        // this.__targetFixture.GetBody().SetAngularDamping(100 - bodyCenter.Length() * 2);
        // _loc4_ = new b2MouseJointDef();
        // _loc4_.bodyA = Simulation.instance.world.GetGroundBody();
        // _loc4_.bodyB = this.__targetFixture.GetBody();
        // _loc4_.target.Set(Main.instance.mouseX / Simulation.WORLD_RATIO,Main.instance.mouseY / Simulation.WORLD_RATIO);
        // _loc4_.maxForce = BASE_MOUSE_FORCE;
        // _loc4_.frequencyHz = 100;
        // this.__mouseJoint = Simulation.instance.world.CreateJoint(_loc4_) as b2MouseJoint;
        // this.__mouseJoint.SetUserData(new JointUserData(false));

		// console.log("mouse down")
	}


    getPairKey(a, b) {
        return [a.index1, b.index1].sort().join("_");
    }

	// Write your code here.

	// private function createMouseJointListener(param1:MouseEvent) : void
    //   {
    //      var _loc2_:b2FilterData = null;
    //      var _loc3_:b2Vec2 = null;
    //      var _loc4_:b2MouseJointDef = null;
    //      var _loc5_:b2JointEdge = null;
    //      Main.instance.stage.focus = Main.instance.stage;
    //      this.destroyMouseJointListener(null);
    //      this.GetBodyAtMouse();
    //      if(this.__targetFixture)
    //      {
    //         if(Boolean(this.__storedTimedFixture) && this.__targetFixture != this.__storedTimedFixture)
    //         {
    //            this.__storedTimedFixture.GetBody().SetLinearDamping(0);
    //            this.__storedTimedFixture.GetBody().SetAngularDamping(0);
    //            Skin(this.__storedTimedFixture.GetBody().GetUserData()).selected = false;
    //            if(HUD.instance.visible)
    //            {
    //               Skin(this.__storedTimedFixture.GetBody().GetUserData()).glowOn(0.5);
    //            }
    //            else
    //            {
    //               Skin(this.__storedTimedFixture.GetBody().GetUserData()).glowOff();
    //            }
    //            Skin(this.__storedTimedFixture.GetBody().GetUserData()).alpha = 1;
    //         }
    //         this.__releaseTimer.stop();
    //         this.__targetFixture.GetBody().SetActive(false);
    //         this.__storedFilterData = this.__targetFixture.GetFilterData();
    //         _loc2_ = new b2FilterData();
    //         _loc2_.maskBits = ~Simulation.CATEGORY_DYNAMIC;
    //         _loc2_.categoryBits = this.__storedFilterData.categoryBits;
    //         this.__targetFixture.SetFilterData(_loc2_);
    //         this.__targetFixture.GetBody().SetActive(true);
    //         _loc3_ = new b2Vec2(Math.abs(Main.instance.mouseX / Simulation.WORLD_RATIO - this.__targetFixture.GetBody().GetWorldCenter().x),Math.abs(Main.instance.mouseY / Simulation.WORLD_RATIO - this.__targetFixture.GetBody().GetWorldCenter().y));
    //         _loc3_.x /= (this.__targetFixture.GetAABB().GetExtents().x + this.__targetFixture.GetAABB().GetExtents().y) / 2;
    //         _loc3_.y /= (this.__targetFixture.GetAABB().GetExtents().x + this.__targetFixture.GetAABB().GetExtents().y) / 2;
    //         this.__targetFixture.GetBody().SetLinearDamping(_loc3_.LengthSquared() * 100);
    //         this.__targetFixture.GetBody().SetAngularDamping(100 - _loc3_.Length() * 2);
    //         _loc4_ = new b2MouseJointDef();
    //         _loc4_.bodyA = Simulation.instance.world.GetGroundBody();
    //         _loc4_.bodyB = this.__targetFixture.GetBody();
    //         _loc4_.target.Set(Main.instance.mouseX / Simulation.WORLD_RATIO,Main.instance.mouseY / Simulation.WORLD_RATIO);
    //         _loc4_.maxForce = BASE_MOUSE_FORCE;
    //         _loc4_.frequencyHz = 100;
    //         this.__mouseJoint = Simulation.instance.world.CreateJoint(_loc4_) as b2MouseJoint;
    //         this.__mouseJoint.SetUserData(new JointUserData(false));
    //         _loc5_ = this.__targetFixture.GetBody().GetJointList();
    //         while(_loc5_)
    //         {
    //            if(JointUserData(_loc5_.joint.GetUserData()).isBreakable)
    //            {
    //               if(Skin(this.__targetFixture.GetBody().GetUserData()).forceArrow == null)
    //               {
    //                  HUD.instance.addForceArrow(this.__targetFixture.GetBody());
    //               }
    //            }
    //            _loc5_ = _loc5_.next;
    //         }
    //         Skin(this.__targetFixture.GetBody().GetUserData()).selected = true;
    //         Skin(this.__targetFixture.GetBody().GetUserData()).glowOn();
    //         Skin(this.__targetFixture.GetBody().GetUserData()).alpha = 0.5;
    //      }
    //   }

    //   private function destroyMouseJointListener(param1:MouseEvent) : void
    //   {
    //      if(this.__targetFixture)
    //      {
    //         this.__targetFixture.GetBody().SetActive(false);
    //         this.__targetFixture.SetFilterData(this.__storedFilterData);
    //         this.__targetFixture.GetBody().SetActive(true);
    //         Skin(this.__targetFixture.GetBody().GetUserData()).alpha = 1;
    //         if(this.__targetFixture.GetBody().GetLinearVelocity().Length() < 8)
    //         {
    //            this.__targetFixture.GetBody().SetLinearDamping(20);
    //            this.__targetFixture.GetBody().SetAngularDamping(20);
    //            this.__storedTimedFixture = this.__targetFixture;
    //            this.__releaseTimer.reset();
    //            this.__releaseTimer.start();
    //         }
    //         else
    //         {
    //            this.__targetFixture.GetBody().SetAngularDamping(0);
    //            this.__targetFixture.GetBody().SetLinearDamping(0);
    //            Skin(this.__targetFixture.GetBody().GetUserData()).selected = false;
    //            if(HUD.instance.visible)
    //            {
    //               Skin(this.__targetFixture.GetBody().GetUserData()).glowOn(0.5);
    //            }
    //            else
    //            {
    //               Skin(this.__targetFixture.GetBody().GetUserData()).glowOff();
    //            }
    //         }
    //      }
    //      this.__targetFixture = null;
    //      if(this.__mouseJoint)
    //      {
    //         Simulation.instance.world.DestroyJoint(this.__mouseJoint);
    //         this.__mouseJoint = null;
    //      }
    //   }

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
