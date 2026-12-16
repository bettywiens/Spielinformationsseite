import { canvas } from "../canvas.js";
import { Box } from "./box.js";
import { Goal } from "/script/jump_and_run/objects/Goal.js";
// import { camera, levelSize } from "/script/jump_and_run/Level/Level.js";


export class Player extends Box
{
    constructor(options, type)
    {
        super(
            {
            position: options.position,
            size: options.size,
            color: "red",
            grav: 0.004,
            friction: 0.2
            },
            type || "Player"
        );

        this.jumpSpeed = 1.5;
        this.walkSpeed = 0.012;
        this.addControls();
    }

    addControls()
    {
        document.addEventListener("keydown", (e) =>
        {
            switch (e.key)
            {                
                case "ArrowRight": // nach rechts gehen                
                    this.acceleration = this.walkSpeed;
                    break;
                case "ArrowLeft": // nach links gehen
                    this.acceleration -= this.walkSpeed;
                    break;
                case "ArrowUp": // springen
                    if (this.onGround) // springen nur, wenn wir auf Boden sind, um Doppelsprünge zu vermeiden
                    {
                        this.onGround = false;                     
                        this.velocity[1] -= this.jumpSpeed;          
                    }
                    break;
            }
        });

        document.addEventListener("keyup", (e) =>
        {
            switch (e.key)
            {
                case "ArrowRight":
                    this.acceleration = 0;
                    break;
                case "ArrowLeft":
                    this.acceleration = 0;
                    break;
            }

        });
    }

    push(box)
    {
        return {
            toLeft: () =>
            {
                if(box.type !== "Box") return false;
                const distance = box.right - this.left;
                
                if (box.canBeMoved([-distance, 0]))
                {
                    console.log("SCHIEBEN || nach links");
                    box.setRight(this.left);
                    return true;
                }

                const smallDistance = box.getDistanceToLeftObject();
                if (box.canBeMoved([-smallDistance, 0]))
                {
                    console.log("SCHIEBEN || SMALL || nach links");
                    box.setLeft(box.left - smallDistance);
                    this.setLeft(box.right);
                    return true;
                }

                return false;
            },
            toRight: () =>
            {
                if(box.type !== "Box") return false;
                const distance = this.right - box.left;
                
                if (box.canBeMoved([distance, 0]))
                {
                    console.log("SCHIEBEN || nach rechts");
                    box.setLeft(this.right);
                    return true;
                }

                const smallDistance = box.getDistanceToRightObject();
                if (box.canBeMoved([smallDistance, 0]))
                {
                    console.log("SCHIEBEN || SMALL || nach rechts");
                    box.setLeft(box.left + smallDistance);
                    this.setRight(box.left);
                    return true;
                }

                return false;
            }
        };
    }

    checkGoal()
    {
        this.level.won = this.level.objectsOfType.Goal.some(goal => 
            this.overlapsWith(goal));
    }

}