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

        this.addObjects(options.objects || []); // Entweder werden gegebene Objekte in Liste eingefügt oder sie bleibt leer
        this.player = null;
        this.timer = new Timer();
        this.timer.update = deltaTime => this.update(deltaTime); // wir legen die update funktion fest und schreiben diese lokal
        this.status = STATUS.READY;
        this.won = false;
        this.keyFunctionReference = e => this.keyFunction(e);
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
        if (e.key === " ") // Pausiert das Spiel, oder startet es wieder, je nach Zustand
        {
            if (this.status === STATUS.READY)
            {
                this.start();
            }
            else if (this.status === STATUS.STARTED)
            {
                this.pause();
            }
            else if (this.status === STATUS.PAUSED)
            {
                this.resume(); 
            }
        }
        else if (e.key === "r" ) // Setzt das Level zurück
        {
            console.log("Pressed r");
            this.reset(); 
        }
    }

    addObjects(objects)
    {
        objects.forEach( obj => this.addObject(obj));
    }

    addObject(obj)
    {
        const type = obj.type;
        this.objects.push(obj); // Zu Objekten hinzufügen
        this.objectsOfType[type].push(obj); // Objekt in TypenListe hinzufügen
        obj.level = this; 
    }

    update(deltaTime) // Jeden Frame (60Hz) werden diese Funktionen ausgeführt
    {
        clearCanvas(); // Nur den aktuellen Zustand zeigen
        this.updateObjects(deltaTime);
        this.updateCamera();
        this.drawObjects();
        this.checkWin();
    }

    updateObjects(deltaTime)
    {
        this.objects.forEach( obj => obj.update(deltaTime));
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
        this.objects.forEach(obj => obj.draw()); // Durch die Objekte iterieren und dann jedes einzelne zeichnen
    }

    checkWin()
    {
        if (!this.won) return; // Wenn noch nicht gewonnen wurde
        this.status = STATUS.PAUSED;
        this.timer.pause();
        this.removeControls();
        this.game.switchToNextLevel();
    }

    start()
    {
        this.player = this.objectsOfType.Player[0]; // Man geht davon aus, dass es nur einen Spieler gibt
        writeInfo(`Level ${this.index}`);
        this.status = STATUS.STARTED;
        this.timer.paused = false;
        this.timer.start();
        setTimeout(hideInfo, 2000); // Nach zwei Sekunden wird die Info ausgeblendet
    }

    // Level pausieren
    pause()
    {
        this.status = STATUS.PAUSED;
        this.timer.pause();
        writeInfo("Pausiert");
    }

    // Level nach Pause wieder starten (nicht neu starten)
    resume()
    {
        this.status = STATUS.STARTED;
        this.timer.paused = false;
        this.timer.start();
        hideInfo(); // PausenInfo wird wieder ausgeblendet
    }

    reset()
    {
        this.objects.forEach( obj => obj.reset());
        this.cameraPosition = [...this.originalCameraPosition]; // Kamera-Position wird auf originale Position zurückgesetzt
    }
}