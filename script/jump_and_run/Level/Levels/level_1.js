import { Level } from "/script/jump_and_run/Level/Level.js";
import { Player } from "/script/jump_and_run/objects/Player.js";
import { Box } from "/script/jump_and_run/objects/Box.js";
import { Rectangle } from "/script/jump_and_run/objects/Rectangle.js";
import { Goal } from "/script/jump_and_run/objects/Goal.js";

export const level1 = new Level
(
    {
        size: [1200, 1000],
        objects: 
        [
            new Player(
            {
                position: [100, 850],
                size: [40, 40],
                color: "red",
            }),
            // new Box(
            // {
            //     position: [400, 1000],
            //     size: [60, 60],
            //     color: "orange",
            // }),
            new Rectangle(
            {
                position: [0, 950],
                size: [1200, 10],
                color: "green"
            }),
            new Rectangle(
            {
                position: [400, 750],
                size: [150, 10],
                color: "green"
            }),
            new Rectangle(
            {
                position: [750, 650],
                size: [30, 10],
                color: "green"
            }),
            new Rectangle(
            {
                position: [450, 500],
                size: [50, 10],
                color: "green"
            }),
            new Rectangle(
            {
                position: [0, 500],
                size: [250, 10],
                color: "green"
            }),
            // new Goal(
            // {
            //     position: [700, 600],
            //     size: [50, 50],
            //     color: "black"
            // }),
        ],


    }
)
