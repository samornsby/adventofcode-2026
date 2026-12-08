import { readFileSync } from "node:fs";

function createSeed(path) {
  const input = readFileSync(path, "utf-8").replaceAll("\r", "");
  const matcher =
    /^Seed\: (?<value>[a-z]+)\nPassword start: (?<start>\d+)\nPassword length: (?<length>\d+)/m;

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

function isTriangularNumber(x) {
  const n = (Math.sqrt(8 * x + 1) - 1) / 2;
  return n;
}

function getPassword(input) {
  const start = input.start - input.value.length;
  const end = start + input.length;

  let password = "";

  for (let i = start; i < end; i++) {
    let n = Math.ceil((Math.sqrt(8 * i + 1) - 1) / 2);
    const offset = (n * (n + 1)) / 2 - i;

    n = n + offset;

    console.log(offset, n);

    while (n > input.value.length) {
      const previous = n;

      n = Math.ceil((Math.sqrt(8 * n) - 1) / 2);
      const offset = previous - (n * (n + 1)) / 2;

      console.log(offset, (n * (n + 1)) / 2, n);

      n = n + offset;
    }

    console.log(input.value[n - 1]);

    // while (n >= input.value.length) {
    //   const size = n;
    //   n = Math.ceil((Math.sqrt(8 * n + 1) - 1) / 2);
    //   const previous = (n * (n + 1)) / 2;

    //   const offset = previous - size;
    //   console.log(n, offset);
    // }

    // if (n === Math.floor(n)) {
    password += input.value[n - 1];
    // } else {
    //   password += "_";
    // }
  }

  return password;
}

let seed = createSeed("./day-8/example.txt");
const result = findPassword(seed);

console.log(result.full, result.password); // dceacbed

console.log(getPassword(seed));

// abcde
// 10 - 13;
//  5 - 8
const example = `
acbedccaedebcaecdebc
`;

// _c_

// dcc
