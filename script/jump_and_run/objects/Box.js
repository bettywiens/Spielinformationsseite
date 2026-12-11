import { Rectangle } from "/script/jump_and_run/objects/Rectangle.js";
import { levelSize } from "/script/jump_and_run/Level/Level_1.js";

export class Box extends Rectangle
{
    constructor(options)
    {
        super(options);
        this.gravitation = 0.005;
        this.friction = 0.01;
        this.velocity = [0,0];
        this.acceleration = 0;
        this.onGround = false;
    }

    update(deltaTime)
    {
        // Geschwindigkeit steigt mit der Beschleunigung
        this.velocity[0] += this.acceleration * deltaTime;

        // Geschwindigkeit wird von Reibung beeinflusst
        this.velocity[0] *= (1 - this.friction);
        this.velocity[1] += this.gravitation * deltaTime;

        // Position verändert sich mit der Geschwindigkeit
        this.position[0] += this.velocity[0] * deltaTime;
        this.position[1] += this.velocity[1] * deltaTime;

        this.onGround = false;

        this.boundToLevel();
    }

    boundToLevel()
    {
        if (this.bottom >= levelSize[1])
        {
            this.velocity[1] = 0;
            this.setBottom(levelSize[1]);
            this.onGround = true;
        }

        if (this.left <= 0)
        {
            this.setLeft(0);
            this.velocity[0] = 0; // Geschwindigkeit in x Richtung = 0, wenn in x Richtung gegen Wand
        }
        else if (this.right >= levelSize[0])
        {
            this.setRight(levelSize[0]);
            this.velocity[0] = 0;
        }

    }
}