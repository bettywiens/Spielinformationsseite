import { Rectangle } from "/script/jump_and_run/objects/Rectangle.js";

const rectangle = new Rectangle({position : [10,10], size : [300,20], color: "green"});

const square = new Rectangle({position : [10,30], size : [200,200], color: "blue"});

rectangle.draw();
square.draw();

console.log(rectangle.overlapsWith(square));      