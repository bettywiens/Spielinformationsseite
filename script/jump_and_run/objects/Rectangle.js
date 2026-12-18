// import { camera } from "/script/jump_and_run/Level/Level.js";
import { context } from "/script/jump_and_run/canvas.js";

export class Rectangle
{
    constructor(options, type)
    {
        this.position = options.position;
        this.size = options.size;
        this.color = options.color;
        this.type = type || "Rectangle";
        this.originalCameraPosition = [...this.position];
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
        context.fillRect(
            this.position[0] - this.level.cameraPosition[0], 
            this.position[1] - this.level.cameraPosition[1],
            this.size[0], 
            this.size[1]
        );
    }

    overlapsWith(object, offset = [0, 0])
    {
        if (this === object) return false;
        return (
            this.left + offset[0] < object.right &&
            this.right + offset[0] > object.left &&
            this.bottom + offset[1] > object.top &&
            this.top + offset[1] < object.bottom
        );
    }

    update()
    {
        //
    }

    reset()
    {
        this.position = [...this.originalCameraPosition]; // Position wird auf originale Position zurückgesetzt
    }
}