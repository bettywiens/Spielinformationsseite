export class Timer
{
    constructor(deltaTime = 1000/60) // 60 ist die maximale FPS
    {
        this.accumulatedTime = 0;
        this.lastTime = null;
        this.deltaTime = deltaTime;
        this.paused = false;
    }

    start()
    {
        requestAnimationFrame(this.loop.bind(this));
        // requestAnimationFrame(): Teilt Browser mit, dass Animation durchgeführt wird und ruft innere Funktion vor dem nächsten Frame auf
        // this.loop: Enthält die Methode für den nächsten Frame
        // .bind(this): Bindet das Objekt an den loop, damit bei einem späteren Aufruf noch klar ist um welches Objekt es sich handelt
    }

    loop(currentTime)
    {
        if (this.paused) return; // Loop wird nur durchgeführt, wenn das Spiel läuft (d.h., wenn es nicht pausiert ist)

        if (this.lastTime)
        {
            this.accumulatedTime += currentTime - this.lastTime; // Differenz der jetzigen Zeit und der Letzten Zeit

            if (this.accumulatedTime > 1000) // Wenn die Differenz 1s übersteigt wird sie auf 1s zurückgesetzt
            {
                this.accumulatedTime = 1000;
            }

            while (this.accumulatedTime > this.deltaTime) // Wenn die Differenz größer als die deltaTime ist wird update Funktion mit deltaTime ersetzt
            {
                this.update(this.deltaTime); // update-Funktion wird alle deltaTime s aufgerufen
                this.accumulatedTime -= this.deltaTime; // deltaTime wird von Differenz abgezogen
            }
        }        
        this.lastTime = currentTime;
        this.start(); // ruft requestAnimationFram erneut auf --> loop
    }

    pause()
    {
        this.lastTime = null;
        this.paused = true;
    }

    update()
    {
        // woanders definieren
    }
}