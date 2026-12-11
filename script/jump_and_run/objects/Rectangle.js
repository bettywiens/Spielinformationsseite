import { context } from "/script/jump_and_run/canvas.js";

export class Rectangle
{
    constructor(options)
    {
        this.position = options.position;
        this.size = options.size;
        this.color = options.color;
        this.type = "Rectangle";
    }

    // Linke x-Position (x1)
    get left()
    {
        return this.position[0];
    }

    // Rechte x-Position (x2)
    get right()
    {
        return this.position[0] + this.size[0];
    }

    // Obere y-Position (y2)
    get top()
    {
        return this.position[1];
    }

    // Untere y-Position (y1)
    get bottom()
    {
        return this.position[1] + this.size[1];
    }

    setLeft(value)
    {
        this.position[0] = value;
    }

    setRight(value)
    {
        this.position[0] = value - this.size[0];
    }

    setTop(value)
    {
        this.position[1] = value;
    }

    setBottom(value)
    {
        this.position[1] = value - this.size[1];
    }

    draw()
    {
        context.fillStyle = this.color;
        context.fillRect(this.position[0], this.position[1], this.size[0], this.size[1]);
    }

    overlapsWith(object)
    {
        if (this === object) return false;
        return (
            this.left <= object.right &&
            this.right >= object.left &&
            this.bottom >= object.top &&
            this.top <= object.bottom
        );
    }
}