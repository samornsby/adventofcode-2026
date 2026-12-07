export function solve(A, B) {
  let a = structuredClone(A);
  B.forEach((v, i) => a[i].push(v));

  gauss(a);

  const b = [];
  a.forEach((row, i) => (b[i] = row.pop()));

  return backSubstitution(a, b);
}

function gauss(A) {
  let h = 0; // pivot row
  let k = 0; // pivot column

  const m = A.length;
  const n = A[0].length - 1; // Exclude augmented column B

  while (h < m && k < n) {
    const iMax = argMax(h, m, k, A);

    if (iMax === -1 || Math.abs(A[iMax][k]) < 1e-12) {
      k++; // No pivot in this column (free variable); advance column only
    } else {
      swapRows(h, iMax, A);
      for (let i = h + 1; i < m; i++) {
        const f = A[i][k] / A[h][k];
        A[i][k] = 0;

        for (let j = k + 1; j < A[i].length; j++) {
          A[i][j] = A[i][j] - A[h][j] * f;
        }
      }
      h++;
      k++;
    }
  }
}

function argMax(h, m, k, A) {
  let iMax = -1;
  let max = 0;

  for (let i = h; i < m; i++) {
    const value = Math.abs(A[i][k]);
    if (value > max) {
      max = value;
      iMax = i;
    }
  }

  return iMax;
}

function swapRows(h, iMax, A) {
  const temp = A[h];
  A[h] = A[iMax];
  A[iMax] = temp;
}

function backSubstitution(U, b) {
  const numVars = U[0].length;
  const x = new Array(numVars).fill(0); // Unconstrained/free variables default to 0

  for (let i = U.length - 1; i >= 0; i--) {
    // Find the leading non-zero entry (pivot) in row i
    const pivotCol = U[i].findIndex((val) => Math.abs(val) > 1e-12);

    if (pivotCol === -1) {
      // Entire row is 0: if b[i] is non-zero, equations contradict each other
      if (Math.abs(b[i]) > 1e-12) {
        throw new Error("System is inconsistent (no solution)");
      }
      continue;
    }

    let sum = 0;
    for (let j = pivotCol + 1; j < numVars; j++) {
      sum += U[i][j] * x[j];
    }
    x[pivotCol] = (b[i] - sum) / U[i][pivotCol];
  }

  return x.map((num) => Math.round(num * 1e9) / 1e9 || 0);
}

//  2x + y -  z =   8
// -3x - y + 2z = -11
// -2x + y + 2z =  -3

// console.log(
//   solve(
//     [
//       [2, 1, -1],
//       [-3, -1, 2],
//       [-2, 1, 2],
//     ],
//     [8, -11, -3],
//   ),
// );
