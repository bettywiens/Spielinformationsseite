import { canvas, clearCanvas } from "/script/jump_and_run/canvas.js";
import { Timer } from "/script/jump_and_run/Timer.js";
import { writeInfo, hideInfo } from "/script/jump_and_run/info.js";

const STATUS = 
{
    READY: 0,
    STARTED: 1,
    PAUSED: 2
}

export class Level
{
    constructor(options)
    {
        this.size = options.size || [canvas.width, canvas.height];
        this.cameraPosition = options.cameraPosition || [0, this.size[1] - canvas.height];
        this.originalCameraPosition = [...this.cameraPosition];
        this.objects = [];
        this.objectsOfType = 
        {
            Rectangle : [],
            Player : [],
            Box : [],
            Goal : []
        };

        this.addObjects(options.objects || []);
        this.player = null;
        this.timer = new Timer();
        this.timer.update = (deltaTime) => this.update(deltaTime);
        this.status = STATUS.READY;
        this.won = false;
        this.keyFunctionReference = (e) => this.keyFunction(e);
        this.game = null;
    }

    addControls()
    {
        window.addEventListener("keydown", this.keyFunctionReference);
    }

    removeControls()
    {
        window.removeEventListener("keydown", this.keyFunctionReference);
    }

    keyFunction(e)
    {
        if (e.key === " ")
        {
            if (this.status === STATUS.READY)
            {
                this.start();
            }
            else if (this.status === STATUS.STARTED)
            {
                this.pause(); // to do
            }
            else if (this.status === STATUS.PAUSED)
            {
                this.resume(); // to do
            }
        }
        else if (e.key === "r" ) // && this.status === STATUS.STARTEDr
        {
            console.log("Pressed r");
            this.reset(); // to do
        }
    }

    addObjects(objects)
    {
        objects.forEach((obj) => this.addObject(obj));
    }

    addObject(obj)
    {
        const type = obj.type;
        this.objects.push(obj);
        this.objectsOfType[type].push(obj);
        obj.level = this;
    }

    update(deltaTime)
    {
        clearCanvas();
        this.updateObjects(deltaTime);
        this.updateCamera();
        this.drawObjects();
        this.checkWin();
    }

    updateObjects(deltaTime)
    {
        this.objects.forEach((obj) => obj.update(deltaTime));
    }

    updateCamera()
    {
        // Kamera-Position immer in der "Mitte" des Spielfeldes
        // x-Richtung:
        this.cameraPosition[0] = Math.max(0, Math.min(this.size[0] - canvas.width, this.player.right - canvas.width / 2));

        // y-Richtung: 
        this.cameraPosition[1] = Math.max(0, Math.min(this.size[1] - canvas.height, this.player.top - canvas.height / 2));
    }

    drawObjects()
    {
        this.objects.forEach((obj) => obj.draw());
    }

    checkWin()
    {
        if (!this.won) return;
        this.status = STATUS.PAUSED;
        this.timer.pause();
        this.removeControls();
        this.game.switchToNextLevel();
    }

    start()
    {
        this.player = this.objectsOfType.Player[0];
        writeInfo(`Level ${this.index}`);
        this.status = STATUS.STARTED;
        this.timer.paused = false;
        this.timer.start();
        setTimeout(hideInfo, 2000);
    }

    pause()
    {
        this.status = STATUS.PAUSED;
        this.timer.pause();
        writeInfo("Pausiert");
    }

    resume()
    {
        this.status = STATUS.STARTED;
        this.timer.paused = false;
        this.timer.start();
        hideInfo();
    }

    reset()
    {
        this.objects.forEach(obj => obj.reset());
        this.cameraPosition = [...this.originalCameraPosition];
    }
}