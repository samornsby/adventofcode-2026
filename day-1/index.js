import * as fs from "node:fs";

const values = fs
  .readFileSync("./day-1/input.txt", "utf-8")
  .split("\n")
  .map((s) => Number.parseInt(s));

const counts = new Map();

values.forEach((value) => {
  const count = counts.get(value);

  count ? counts.set(value, count + 1) : counts.set(value, 1);
});

const sortedCounts = [...counts.entries()].toSorted(
  ([, count1], [, count2]) => count2 - count1,
);

function sum(counts) {
  return counts.reduce((total, [value]) => total * value, 1);
}

console.log(sum(sortedCounts.slice(0, 3))); // 11420235
console.log(sum(sortedCounts.slice(sortedCounts.length - 3))); // 54025476
