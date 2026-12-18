import { Rectangle } from "/script/jump_and_run/objects/Rectangle.js";


export class Box extends Rectangle
{
    constructor(options, type)
    {
        const {position, size, color, gravity, friction, velocity} = options;
        super({position, size, color}, type || "Box");
        this.gravitation = gravity || 0.005;
        this.friction = friction || 0;
        this.velocity = velocity || [0, 0];
        this.originalVelocity = [...this.velocity]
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

    reset()
    {
        this.position = [...this.originalCameraPosition];
        this.velocity = [...this.originalVelocity];
        this.acceleration = 0;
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
        console.log(deltaTime);
    }

    push()
    {
        return {
            toLeft: () => false,
            toRight: () => false,
        }
    }

    update(deltaTime)
    {
        this.prePosition = [...this.position]; // Vorherige Position ist Position bevor Physik angewendet wird

        this.applyPhysics(deltaTime);

        this.level.objects.forEach(obj => {
            if (obj.type === "Goal") return;
            this.collideWith(obj).fromAbove();
            this.collideWith(obj).fromBelow();
            this.collideWith(obj).fromLeft();
            this.collideWith(obj).fromRight();
        });

        this.boundToLevel();        
        this.checkGoal();
    }

    checkGoal()
    {

    }

    collideWith(obj)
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
                    if (this.push(obj).toRight()) return;
                    this.setRight(obj.left); // Die Position der rechten Seite wird zur Position der linken Seite des Objektes mit dem wir kollidieren
                    this.velocity[0] = 0;
                }
            },
            fromRight : () => 
            {
                if (this.preLeft >= obj.right && this.overlapsWith(obj))
                {
                    console.log("KOLLISION || rechts nach links");
                    if (this.push(obj).toLeft()) return;
                    this.setLeft(obj.right); // Die Position der linken Seite wird zur Position der rechten Seite des Objektes mit dem wir kollidieren
                    this.velocity[0] = 0;
                }
            }
        }
    }

    boundToLevel()
    {
        if (this.bottom >= this.level.size[1])
        {
            this.velocity[1] = 0;
            this.setBottom(this.level.size[1]);
            this.onGround = true;
        }

        if (this.left <= 0)
        {
            this.setLeft(0);
            this.velocity[0] = 0; // Geschwindigkeit in x Richtung = 0, wenn in x Richtung gegen Wand
        }
        else if (this.right >= this.level.size[0])
        {
            this.setRight(this.level.size[0]);
            this.velocity[0] = 0;
        }
    }

    canBeMoved(offset)
    {
        if (this.left + offset[0] < 0 || 
            this.right + offset[0] > this.level.size[0] ||
            this.top + offset[1] < 0 ||
            this.bottom + offset[1] > this.level.size[1])
        {
            return false;
        }

        return [...this.level.objectsOfType.Rectangle, ...this.level.objectsOfType.Box]
            .every(obj => !this.overlapsWith(obj, offset));
    }

    getDistanceToRightObject()
    {
        let distance = this.level.size[0] - this.right;
        [...this.level.objectsOfType.Rectangle, ...this.level.objectsOfType.Box]
            .forEach((obj) =>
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

    getDistanceToLeftObject()
    {
        let distance = this.left;
        [...this.level.objectsOfType.Rectangle, ...this.level.objectsOfType.Box]
        .forEach((obj) =>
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