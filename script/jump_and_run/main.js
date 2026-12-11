import { Box } from "/script/jump_and_run/objects/box.js";
import { clearCanvas } from "/script/jump_and_run/canvas.js";
import { timer } from "/script/jump_and_run/Timer.js";

const b = new Box(
{
    position: [100, 100],
    size: [100,100],
    color: "red",
})

b.draw();

b.velocity = [0.1, -0.8]; 

timer.update = (deltaTime) => 
{
    clearCanvas();
    b.update(deltaTime);
    b.draw();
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