import { readFileSync } from "node:fs";

function createSeed(path) {
  const input = readFileSync(path, "utf-8");
  const matcher =
    /Seed\: (?<value>[a-z]+)\nPassword start: (?<start>\d+)\nPassword length: (?<length>\d+)/m;

  const { value, start, length } = matcher.exec(input).groups;

  return {
    value,
    start: Number.parseInt(start),
    length: Number.parseInt(length),
  };
}

function step(seed, n) {
  const start = n - 1;
  const end = start + n;
  const next = seed.value.slice(start, end).split("").toReversed().join("");

  return {
    ...seed,
    value: seed.value + next,
  };
}

function findPassword(seed) {
  let _seed = seed;
  let n = 1;

  while (_seed.value.length < seed.start + seed.length) {
    _seed = step(_seed, n);
    n++;
  }

  return {
    password: _seed.value.slice(seed.start - 1, seed.start - 1 + seed.length),
    full: _seed.value,
  };
}

let seed = createSeed("./day-8/example.txt");
const result = findPassword(seed);

console.log(result.password); // gvcnrpvcfwrngvcn
