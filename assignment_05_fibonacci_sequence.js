// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 5
// =============================================================================
//
// TASK: Fibonacci Sequence Generator
//
// The Fibonacci sequence is a series of numbers where each number is the sum
// of the two numbers before it:
//
//   0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...
//
// Write a JavaScript program with TWO parts, each implemented as a function.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_05_fibonacci_sequence.js
//
// -----------------------------------------------------------------------------
// PART A — Print the First N Terms
// -----------------------------------------------------------------------------
// - Ask the user how many terms (N) to display.
// - Print the first N numbers of the Fibonacci sequence on one line.
//
// Example:
//   How many terms? 7
//   Fibonacci sequence: 0 1 1 2 3 5 8
//
// -----------------------------------------------------------------------------
// PART B — Check if a Number Belongs to the Sequence
// -----------------------------------------------------------------------------
// - Ask the user to enter a number.
// - Determine whether that number is a Fibonacci number.
// - Print an appropriate message.
//
// Example:
//   Enter a number to check: 13
//   13 is a Fibonacci number.
//
//   Enter a number to check: 20
//   20 is NOT a Fibonacci number.
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Use a loop (not recursion) to generate the sequence in both parts.
// - N must be a positive integer. If it is not, print an error message.
// - Each part must be implemented in its own function (see scaffold below).
//

//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================


const readlineSync = require('readline-sync');

function readMatrix(rows, cols, label) {
  const matrix = [];
  for (let i = 0; i < rows; i++) {
    const row = readlineSync.question(`Enter row ${i + 1}${label}: `).split(' ').map(Number);
    matrix.push(row);
  }
  return matrix;
}

function printMatrix(matrix) {
  for (let i = 0; i < matrix.length; i++) {
    console.log(matrix[i].join('  '));
  }
}

function transposeMatrix(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result = [];

  for (let j = 0; j < cols; j++) {
    const newRow = [];
    for (let i = 0; i < rows; i++) {
      newRow.push(matrix[i][j]);
    }
    result.push(newRow);
  }

  return result;
}

function addMatrices(a, b) {
  const rows = a.length;
  const cols = a[0].length;
  const result = [];

  for (let i = 0; i < rows; i++) {
    const newRow = [];
    for (let j = 0; j < cols; j++) {
      newRow.push(a[i][j] + b[i][j]);
    }
    result.push(newRow);
  }

  return result;
}

function multiplyMatrices(a, b) {
  const rowsA = a.length;
  const colsA = a[0].length;
  const colsB = b[0].length;
  const result = [];

  for (let i = 0; i < rowsA; i++) {
    const newRow = [];
    for (let j = 0; j < colsB; j++) {
      let sum = 0;
      for (let k = 0; k < colsA; k++) {
        sum += a[i][k] * b[k][j];
      }
      newRow.push(sum);
    }
    result.push(newRow);
  }

  return result;
}

function main() {
  console.log("=== Part A: Transpose ===");
  const rowsA = readlineSync.questionInt("Enter number of rows: ");
  const colsA = readlineSync.questionInt("Enter number of columns: ");
  const matrixA = readMatrix(rowsA, colsA, '');

  console.log("\nOriginal Matrix:");
  printMatrix(matrixA);
  console.log("\nTransposed Matrix:");
  printMatrix(transposeMatrix(matrixA));

  console.log("\n=== Part B: Matrix Addition ===");
  const addRows = readlineSync.questionInt("Enter number of rows: ");
  const addCols = readlineSync.questionInt("Enter number of columns: ");
  console.log("Matrix 1:");
  const matrix1 = readMatrix(addRows, addCols, '');
  console.log("Matrix 2:");
  const matrix2 = readMatrix(addRows, addCols, '');

  console.log("\nSum:");
  printMatrix(addMatrices(matrix1, matrix2));

  console.log("\n=== Part C: Matrix Multiplication ===");
  const rowsM = readlineSync.questionInt("Enter rows of Matrix A: ");
  const colsM = readlineSync.questionInt("Enter columns of Matrix A (= rows of Matrix B): ");
  const colsN = readlineSync.questionInt("Enter columns of Matrix B: ");

  console.log("Matrix A:");
  const matA = readMatrix(rowsM, colsM, '');
  console.log("Matrix B:");
  const matB = readMatrix(colsM, colsN, '');

  console.log("\nProduct:");
  printMatrix(multiplyMatrices(matA, matB));
}

main();

Message collapsed
javascript
const readlineSync = require('readline-sync');

function printFibonacciTerms(n) {
  const sequence = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    sequence.push(a);
    const next = a + b;
    a = b;
    b = next;
  }

  console.log(`Fibonacci sequence: ${sequence.join(' ')}`);
}

function isFibonacciNumber(num) {
  let a = 0, b = 1;

  if (num === 0) {
    return true;
  }

  while (a <= num) {
    if (a === num) {
      return true;
    }
    const next = a + b;
    a = b;
    b = next;
  }

  return false;
}

function main() {
  const n = readlineSync.questionInt("How many terms? ");

  if (n <= 0) {
    console.log("Error: N must be a positive integer.");
    return;
  }

  printFibonacciTerms(n);

  const num = readlineSync.questionInt("Enter a number to check: ");

  if (isFibonacciNumber(num)) {
    console.log(`${num} is a Fibonacci number.`);
  } else {
    console.log(`${num} is NOT a Fibonacci number.`);
  }
}

main();

