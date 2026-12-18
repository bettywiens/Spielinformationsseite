import { level1 } from "/script/jump_and_run/Level/Levels/level_1.js";
import { level2 } from "/script/jump_and_run/Level/Levels/level_2.js";
import { writeInfo } from "/script/jump_and_run/info.js";

const levelCount = document.getElementById("levelCount");

export class Game
{
    constructor(levelList)
    {
        this.levelList = [];

        for (const level of levelList)
        {
            this.levelList.push(level);
            level.game = this; 
            level.index = this.levelList.length; // Die Länge der Liste zu dem Zeitpunkt nachdem das Level hinzugefügt wurde
        }

        this.currentLevelIndex = 1;
    }

    get currentLevel()
    {
        return this.levelList[this.currentLevelIndex - 1];
    }

    start()
    {
       if (this.levelList.length === 0) return; // Wenn keine Level in der Liste sind
       this.currentLevel.drawObjects();
       this.currentLevel.addControls();
       levelCount.innerText = "Level " + this.currentLevelIndex;
       writeInfo("Drücke 'Leertaste', um das Spiel zu starten.<br>Drücke 'r', um neu zu starten");
    }

    switchToNextLevel()
    {
        this.currentLevelIndex++;
        if (this.currentLevelIndex > this.levelList.length)
        {
            writeInfo("Du hast alle Level gewonnen!");
            return;
        }

        this.currentLevel.drawObjects();
        this.currentLevel.start();
        this.currentLevel.addControls();
        levelCount.innerText = "Level " + this.currentLevelIndex;
    }
}

export const game = new Game([level1, level2]); // Spiel mit ersten zwei Leveln wird erstellt