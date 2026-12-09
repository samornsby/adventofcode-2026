import { readFileSync } from "node:fs";

const wireMap = new Map([
  [0b1010, "|"],
  [0b0101, "-"],
  [0b0110, "F"],
  [0b0011, "7"],
  [0b1100, "L"],
  [0b1001, "J"],
]);

const printTimes = new Map([
  ["|", 2],
  ["-", 3],
  ["F", 5],
  ["7", 7],
  ["L", 11],
  ["J", 13],
]);

const grid = readFileSync("day-9/example.txt", "utf-8")
  .replaceAll("\r", "")
  .split("\n")
  .map((row) => row.split(""));

function getConnection(grid, x, y) {
  let connection = 0b0000;

  const top = grid[y - 1]?.[x];
  const right = grid[y][x + 1];
  const bottom = grid[y + 1]?.[x];
  const left = grid[y][x - 1];

  if (top === "|" || top === "F" || top === "7") connection |= 0b1000;
  if (right === "-" || right === "7" || right === "J") connection |= 0b0100;
  if (bottom === "|" || bottom === "L" || bottom === "J") connection |= 0b0010;
  if (left === "-" || left === "F" || left === "L") connection |= 0b0001;

  if (wireMap.has(connection)) {
    return wireMap.get(connection);
  }

  if (top === ".") connection |= 0b1000;
  if (right === ".") connection |= 0b0100;
  if (bottom === ".") connection |= 0b0010;
  if (left === ".") connection |= 0b0001;

  return wireMap.get(connection);
}

function getConnections(grid, x, y) {
  let connection = 0b0000;

  const top = grid[y - 1]?.[x];
  const right = grid[y][x + 1];
  const bottom = grid[y + 1]?.[x];
  const left = grid[y][x - 1];

  if (top === "|" || top === "F" || top === "7") connection |= 0b1000;
  if (right === "-" || right === "7" || right === "J") connection |= 0b0100;
  if (bottom === "|" || bottom === "L" || bottom === "J") connection |= 0b0010;
  if (left === "-" || left === "F" || left === "L") connection |= 0b0001;

  if (wireMap.has(connection)) {
    return [wireMap.get(connection)];
  }

  const connections = [];

  if (top === ".") connections.push(connection | 0b1000);
  if (right === ".") connections.push(connection | 0b0100);
  if (bottom === ".") connections.push(connection | 0b0010);
  if (left === ".") connections.push(connection | 0b0001);

  return connections.filter((c) => wireMap.has(c)).map((c) => wireMap.get(c));
}

function plotTraces(_grid) {
  let looping = true;
  const grid = structuredClone(_grid);

  while (looping) {
    looping = false;

    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        const cell = grid[y][x];

        if (cell !== ".") {
          continue;
        }

        let wire = getConnection(grid, x, y);
        if (wire) {
          grid[y][x] = wire[0];
          looping = true;
        }
      }
    }
  }

  return grid;
}

function countTraces(grid) {
  let total = 0;

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      const cell = grid[y][x];

      if (cell === "." || cell === "#") {
        continue;
      }
      total += (1 + y + x * 1000) * printTimes.get(cell);
    }
  }

  return total;
}

function isComplete(grid) {
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] === ".") return false;
    }
  }
  return true;
}

function backtrack(grid, edits, x = 0, y = 0) {
  if (y >= grid.length) {
    return grid;
  }

  if (!edits[y][x]) {
    if (x < grid[y].length - 1) {
      backtrack(grid, edits, x + 1, y);
    } else {
      backtrack(grid, edits, 0, y + 1);
    }
  }

  const c = getConnections(grid, x, y);
  for (const wire of c) {
    grid[y][x] = wire;

    if (x < grid[y].length - 1) {
      backtrack(grid, edits, x + 1, y);
    } else {
      backtrack(grid, edits, 0, y + 1);
    }

    if (isComplete(grid)) {
      return grid;
    }
  }

  if (edits[y][x]) {
    grid[y][x] = ".";
  }
  return grid;
}

console.log(grid.map((row) => row.join("")).join("\n") + "\n");
const tracedGrid = plotTraces(grid);
console.log(tracedGrid.map((row) => row.join("")).join("\n"));

console.log(countTraces(tracedGrid)); // 8055225925

console.log(tracedGrid.map((row) => row.join("")).join("\n") + "\n");
console.log(
  backtrack(
    tracedGrid,
    tracedGrid.map((row) => row.map((cell) => cell === ".")),
  )
    .map((row) => row.join(""))
    .join("\n"),
);
