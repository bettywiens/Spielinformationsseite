import { Rectangle } from "/script/jump_and_run/objects/Rectangle.js";

export class Goal extends Rectangle
{
    constructor(options, type)
    {
        super(options, type || "Goal");
    }
}