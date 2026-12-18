import { Level } from "/script/jump_and_run/Level/Level.js";
import { Player } from "/script/jump_and_run/objects/Player.js";
import { Box } from "/script/jump_and_run/objects/Box.js";
import { Rectangle } from "/script/jump_and_run/objects/Rectangle.js";
import { Goal } from "/script/jump_and_run/objects/Goal.js";

export const level2 = new Level
(
    {
        size: [1200, 1000],
        objects: 
        [
            new Player(
            {
                position: [100, 1000],
                size: [40, 40],
                color: "purple",
            }),
            new Box(
            {
                position: [700, 1000],
                size: [60, 60],
                color: "orange",
            }),
            new Rectangle(
            {
                position: [200, 750],
                size: [100, 10],
                color: "green"
            }),
            new Rectangle(
            {
                position: [500, 700],
                size: [400, 10],
                color: "green"
            }),
            new Box(
            {
                position: [750, 640],
                size: [60, 60],
                color: "orange"
            }),
            new Rectangle(
            {
                position: [200, 450],
                size: [200, 10],
                color: "green"
            }),
            new Rectangle(
            {
                position: [500, 250],
                size: [800, 10],
                color: "green"
            }),
            new Goal(
            {
                position: [1150, 200],
                size: [50, 50],
                color: "black"
            }),
        ],


    }
)