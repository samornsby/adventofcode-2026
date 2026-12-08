import { readFileSync } from "node:fs";

function parseSeed(string) {
  const [, seed, start, length] =
    /Seed\: ([a-z]+)\nPassword start: (\d+)\nPassword length: (\d+)/.exec(
      string,
    );

  return {
    seed,
    start: Number.parseInt(start),
    length: Number.parseInt(length),
  };
}

function nthTriangle(x) {
  return (Math.sqrt(8 * x + 1) - 1) / 2;
}

function nTriangle(n) {
  return (n * (n + 1)) / 2;
}

function getLetter(seed, index) {
  while (index >= seed.length) {
    index -= seed.length;

    const n = Math.floor(nthTriangle(index));
    const offset = nTriangle(n) - index;

    index = 2 * n + offset; // going from index n to n + n => 2n
  }

  return seed[index];
}

function getPassword(seed, start, length) {
  let s = "";
  for (let i = start - 1; i < start - 1 + length; i++) {
    s += getLetter(seed, i);
  }
  return s;
}

const input = readFileSync("day-8/input.txt", "utf-8").replaceAll("\r", "");
const { seed, start, length } = parseSeed(input);

console.log(getPassword(seed, start, length)); // gvcnrpvcfwrngvcn
console.log(getPassword(seed, start + 100000000000000, length)); // gnfwrrncvgnfrpvg
