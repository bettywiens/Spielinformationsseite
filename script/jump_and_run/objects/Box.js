import { Rectangle } from "/script/jump_and_run/objects/Box.js";

export class Box extends Rectangle
{
    constructor(options)
    {
        super(options);
        this.grav = 0.005;
        this.friction = 0;
        this.velocity
    }
}