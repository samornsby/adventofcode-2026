import { readFileSync } from "node:fs";

const LOCATION_AT = /(?<name>[A-Z]+) is at (?<x>[0-9]+)\,(?<y>[0-9]+)/;
const LOCATION_FROM =
  /(?<name>[A-Z]+) is (?<x>[\+|\-][0-9]+)\,(?<y>[\+|\-][0-9]+) from (?<other>[A-Z]+)/;
const LOCATION_BETWEEN =
  /(?<name>[A-Z]+) is between (?<p1>[A-Z]+) and (?<p2>[A-Z]+)/;

function plot(instructions) {
  const positions = new Map();
  let instructionCopy = [...instructions];

  while (instructionCopy.length > 0) {
    let unchanged = true;

    for (let i = 0; i < instructionCopy.length; i++) {
      const instruction = instructionCopy[i];

      const at = LOCATION_AT.exec(instruction)?.groups;
      if (at) {
        unchanged = false;
        positions.set(at.name, {
          x: Number.parseInt(at.x),
          y: Number.parseInt(at.y),
        });
        instructionCopy[i] = undefined;
        continue;
      }

      const from = LOCATION_FROM.exec(instruction)?.groups;
      if (from && positions.has(from.other)) {
        unchanged = false;
        const point = positions.get(from.other);
        const x = point.x + Number.parseInt(from.x);
        const y = point.y + Number.parseInt(from.y);

        positions.set(from.name, { x, y });
        instructionCopy[i] = undefined;
        continue;
      }

      const between = LOCATION_BETWEEN.exec(instruction)?.groups;
      if (between && positions.has(between.p1) && positions.has(between.p2)) {
        unchanged = false;
        const p1 = positions.get(between.p1);
        const p2 = positions.get(between.p2);

        const x = (p1.x + p2.x) / 2;
        const y = (p1.y + p2.y) / 2;

        positions.set(between.name, { x, y });
        instructionCopy[i] = undefined;
        continue;
      }
    }
    instructionCopy = instructionCopy.filter((i) => i !== undefined);

    if (unchanged) {
      return positions;
    }
  }

  return positions;
}

const positions = plot(readFileSync("./day-7/input.txt", "utf-8").split("\n"));
console.log(positions.get("SHOVEL")); // 16928,11365
