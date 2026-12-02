import { readFileSync } from "node:fs";

const program = readFileSync("./day-2/input.txt", "utf-8").split("");

class Color {
  constructor(r, o, y, g, b, v) {
    this.r = r;
    this.o = o;
    this.y = y;
    this.g = g;
    this.b = b;
    this.v = v;
  }
}

const RED = new Color(6, 1, 2, 3, 4, 5);
const ORANGE = new Color(5, 6, 1, 2, 3, 4);
const YELLOW = new Color(4, 5, 6, 1, 2, 3);
const GREEN = new Color(3, 4, 5, 6, 1, 2);
const BLUE = new Color(2, 3, 4, 5, 6, 1);
const VIOLET = new Color(1, 2, 3, 4, 5, 6);

const colorMap = new Color(RED, ORANGE, YELLOW, GREEN, BLUE, VIOLET);

function totalDistance(start, program) {
  let position = start;

  return program.reduce((total, nextPosition) => {
    const distance = colorMap[position][nextPosition];
    position = nextPosition;
    return total + distance;
  }, 0);
}

function nextColorIndex(start, program) {
  let biggest = -1;
  let biggestIndex = 0;

  for (let i = 0; i < program.length; i++) {
    const color = program[i];
    const distance = colorMap[start][color];

    if (distance === 6) {
      return i;
    }
    if (biggest < distance) {
      biggest = distance;
      biggestIndex = i;
    }
  }

  return biggestIndex;
}

function rearrange(start, program) {
  let position = start;
  const programCopy = [...program];
  let rearrangedProgram = [];

  while (programCopy.length !== 0) {
    const index = nextColorIndex(position, programCopy);
    rearrangedProgram = [...rearrangedProgram, ...programCopy.splice(index, 1)];
    position = rearrangedProgram.at(-1);
  }

  return rearrangedProgram;
}

console.log(totalDistance("r", program)); // 3546
console.log(totalDistance("r", rearrange("r", program))); // 5761
