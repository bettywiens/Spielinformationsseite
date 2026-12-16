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
                color: "red",
            }),
            new Box(
            {
                position: [400, 1000],
                size: [60, 60],
                color: "orange",
            }),
            new Rectangle(
            {
                position: [200, 800],
                size: [100, 10],
                color: "blue"
            }),
            new Rectangle(
            {
                position: [300, 100],
                size: [10, 100],
                color: "blue"
            }),
            new Rectangle(
            {
                position: [400, 700],
                size: [500, 10],
                color: "green"
            }),
            new Rectangle(
            {
                position: [100, 300],
                size: [500, 10],
                color: "green"
            }),
            new Goal(
            {
                position: [700, 600],
                size: [50, 50],
                color: "black"
            }),
        ],


    }
)