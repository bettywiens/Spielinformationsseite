import { Box } from "/script/jump_and_run/objects/box.js";
import { Player } from "/script/jump_and_run/objects/Player.js";
import { clearCanvas } from "/script/jump_and_run/canvas.js";
import { timer } from "/script/jump_and_run/Timer.js";
import { Rectangle } from "/script/jump_and_run/objects/Rectangle.js";

const p = new Player(
{
    position: [100, 100],
    size: [40, 40],
    color: "red",
});

const b = new Box(
{
    position: [400, 500],
    size: [60, 60],
    color: "orange",
});

const r = new Rectangle(
{
    position: [400, 340],
    size: [100, 10],
    color: "blue"
});

const s = new Rectangle(
{
    position: [200, 500],
    size: [10, 100],
    color: "blue"
});

// const y = new Rectangle(
// {
//     position: [600, 500],
//     size: [10, 100],
//     color: "blue"
// });

console.log(p.type);
console.log(r.type);
console.log(s.type);

const objects = [p, r, s, b];


timer.update = (deltaTime) => 
{
    clearCanvas();
    
    objects.forEach((obj) => obj.update(deltaTime, objects));
    objects.forEach((obj) => obj.draw());
};

timer.start();

// window.addEventListener("keydown", (e) => 
// {
//     if (e.key === " ")
//     {
//         clearCanvas();
//         b.update(1000 / 60);
//         b.draw();
//     }    
// });