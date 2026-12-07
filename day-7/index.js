import { readFileSync } from "node:fs";
import { solve } from "../lib/gauss";
import { buildEquations } from "./instructions";

const instructions = readFileSync("./day-7/input.txt", "utf-8").split("\n");

const [equations, dxs, dys, locations] = buildEquations(instructions);
const xSolutions = solve(equations, dxs);
const ySolutions = solve(equations, dys);

const shovelIndex = locations.get("SHOVEL");
const xIndex = locations.get("X");

console.log(`${xSolutions[shovelIndex]},${ySolutions[shovelIndex]}`); // 16928,11365
console.log(`${xSolutions[xIndex]},${ySolutions[xIndex]}`); // 18939,17049
