import { Rectangle } from "/script/jump_and_run/objects/Rectangle.js";
import { levelSize } from "/script/jump_and_run/Level/Level_1.js";

export class Box extends Rectangle
{
    constructor(options, type)
    {
        const {position, size, color, gravity, friction, velocity} = options;
        super({position, size, color}, type || "Box");
        this.gravitation = gravity || 0.005;
        this.friction = friction || 0;
        this.velocity = velocity || [0, 0];
        this.acceleration = 0;
        this.onGround = false;

        this.prePosition = [...this.position]; // Anfangszustand ist Kopie der Position
    }

    get preLeft()
    {
        return this.prePosition[0];
    }

    get preRight()
    {
        return this.prePosition[0] + this.size[0];
    }

    get preTop()
    {
        return this.prePosition[1];
    }

    get preBottom()
    {
        return this.prePosition[1] + this.size[1];
    }

    applyPhysics(deltaTime)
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
    }

    push()
    {
        return {
            toLeft: () => false,
            toRight: () => false,
        }
    }

    update(deltaTime, objects)
    {
        this.prePosition = [...this.position]; // Vorherige Position ist Position bevor Physik angewendet wird

        this.applyPhysics(deltaTime);

        objects.forEach(obj => {
            this.collideWith(obj, objects).fromAbove();
            this.collideWith(obj, objects).fromBelow();
            this.collideWith(obj, objects).fromLeft();
            this.collideWith(obj, objects).fromRight();
        });

        this.boundToLevel();
    }

    collideWith(obj, objects)
    {
        return {
            fromAbove : () => 
            {
                if (this.preBottom <= obj.top && this.overlapsWith(obj))
                {
                    console.log("KOLLISION || von oben nach unten");
                    this.setBottom(obj.top);
                    this.velocity[1] = 0;
                    this.onGround = true;
                }
            },
            fromBelow : () => 
            {
                if (this.preTop >= obj.bottom && this.overlapsWith(obj))
                {
                    console.log("KOLLISION || von unten nach oben");
                    this.setTop(obj.bottom);
                    this.velocity[1] = 0;                
                }
            },
            fromLeft : () => 
            {
                if (this.preRight <= obj.left && this.overlapsWith(obj))
                {
                    console.log("KOLLISION || links nach rechts");
                    if (this.push(obj, objects).toRight()) return;
                    this.setRight(obj.left); // Die Position der rechten Seite wird zur Position der linken Seite des Objektes mit dem wir kollidieren
                    this.velocity[0] = 0;
                }
            },
            fromRight : () => 
            {
                if (this.preLeft >= obj.right && this.overlapsWith(obj))
                {
                    console.log("KOLLISION || rechts nach links");
                    if (this.push(obj, objects).toLeft()) return;
                    this.setLeft(obj.right); // Die Position der linken Seite wird zur Position der rechten Seite des Objektes mit dem wir kollidieren
                    this.velocity[0] = 0;
                }
            }
        }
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

    canBeMoved(offset, objects)
    {
        if (this.left + offset[0] < 0 || 
            this.right + offset[0] > levelSize[0] ||
            this.top + offset[1] < 0 ||
            this.bottom + offset[1] > levelSize[1])
        {
            return false;
        }

        return objects
            .filter(obj => obj.type === "Rectangle" || obj.type === "Box")
            .every(obj => !this.overlapsWith(obj, offset));
    }

    getDistanceToRightObject(objects)
    {
        let distance = levelSize[0] - this.right;
        objects.filter(obj => obj.type === "Rectangle" || obj.type === "Box")
        .forEach(obj =>
        {
            if (this.right <= obj.left && 
                this.bottom > obj.top && 
                this.top < obj.bottom)
            {
                distance = Math.min(distance, obj.left - this.right);
            }
        });

        return distance;
    }

    getDistanceToLeftObject(objects)
    {
        let distance = this.left;
        objects.filter(obj => obj.type === "Rectangle" || obj.type === "Box")
        .forEach(obj =>
        {
            if (this.left >= obj.right && 
                this.bottom > obj.top && 
                this.top < obj.bottom)
            {
                distance = Math.min(distance, this.left - obj.right);
            }
        });

        return distance;
    }
}