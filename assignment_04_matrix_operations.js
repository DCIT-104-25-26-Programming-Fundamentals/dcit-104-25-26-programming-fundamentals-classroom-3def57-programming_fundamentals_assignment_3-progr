// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 4
// =============================================================================
//
// TASK: Matrix Operations
//
// Write a JavaScript program that performs three operations on matrices
// (2D arrays), each implemented in its own function.
//
// In JavaScript, a matrix is represented as an array of arrays:
//   let matrix = [[1, 2, 3], [4, 5, 6]];   // 2 rows, 3 columns
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_04_matrix_operations.js
//
// -----------------------------------------------------------------------------
// PART A — Transpose a Matrix
// -----------------------------------------------------------------------------
// - Read an M x N matrix from the user.
// - Compute and display its transpose (rows become columns, columns become rows).
//
// Example (2 x 3 input):
//
//   Original Matrix:      Transposed Matrix:
//   1  2  3               1  4
//   4  5  6               2  5
//                         3  6
//
// -----------------------------------------------------------------------------
// PART B — Add Two Matrices
// -----------------------------------------------------------------------------
// - Read two matrices of exactly the same size (M x N).
// - Compute their element-wise sum and display the result.
//
// -----------------------------------------------------------------------------
// PART C — Multiply Two Matrices
// -----------------------------------------------------------------------------
// - Read matrix A of size M x N and matrix B of size N x P.
//   (Number of COLUMNS in A must equal number of ROWS in B.)
// - Compute and display the matrix product A x B (result is M x P).
//
// -----------------------------------------------------------------------------
// EXPECTED INPUT FORMAT
// -----------------------------------------------------------------------------
// When entering a row, the user types all values on one line separated by spaces:
//
//   Enter number of rows: 2
//   Enter number of columns: 3
//   Enter row 1: 1 2 3
//   Enter row 2: 4 5 6
//
// Hint: Use row.split(' ').map(Number) to convert a line of text into an array
// of numbers.
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Use nested loops for all operations (no external libraries).
// - Each operation must be in its own function (see scaffold below).
// - Display each matrix in a neat, aligned grid format.
// - Tip: Complete Part A first, then Parts B and C.
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

function readMatrix(promptName) {
  const rows = readlineSync.questionInt(`Enter number of rows for ${promptName}: `);
  const cols = readlineSync.questionInt(`Enter number of columns for ${promptName}: `);

  if (rows <= 0 || cols <= 0) {
    console.log('Error: Number of rows and columns must be positive integers.');
    return null;
  }

  const matrix = [];
  for (let row = 0; row < rows; row++) {
    const rowInput = readlineSync.question(`Enter row ${row + 1}: `);
    const values = rowInput.split(' ').map(Number);

    if (values.length !== cols || values.some((value) => Number.isNaN(value))) {
      console.log('Error: Invalid row input. Please enter exactly the expected number of numeric values.');
      return null;
    }

    matrix.push(values);
  }

  return matrix;
}

function transposeMatrix(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const transposed = [];

  for (let col = 0; col < cols; col++) {
    const newRow = [];
    for (let row = 0; row < rows; row++) {
      newRow.push(matrix[row][col]);
    }
    transposed.push(newRow);
  }

  return transposed;
}

function addMatrices(matrixA, matrixB) {
  const rows = matrixA.length;
  const cols = matrixA[0].length;
  const sum = [];

  for (let row = 0; row < rows; row++) {
    const newRow = [];
    for (let col = 0; col < cols; col++) {
      newRow.push(matrixA[row][col] + matrixB[row][col]);
    }
    sum.push(newRow);
  }

  return sum;
}

function multiplyMatrices(matrixA, matrixB) {
  const rowsA = matrixA.length;
  const colsA = matrixA[0].length;
  const colsB = matrixB[0].length;
  const product = [];

  for (let row = 0; row < rowsA; row++) {
    const newRow = [];
    for (let col = 0; col < colsB; col++) {
      let value = 0;
      for (let k = 0; k < colsA; k++) {
        value += matrixA[row][k] * matrixB[k][col];
      }
      newRow.push(value);
    }
    product.push(newRow);
  }

  return product;
}

function getMatrixWidth(matrix) {
  let width = 0;
  for (const row of matrix) {
    for (const value of row) {
      const length = String(value).length;
      if (length > width) {
        width = length;
      }
    }
  }
  return width + 1;
}

function displayMatrix(title, matrix) {
  console.log(`${title}`);
  const width = getMatrixWidth(matrix);

  for (const row of matrix) {
    let line = '';
    for (const value of row) {
      line += String(value).padStart(width, ' ');
    }
    console.log(line.trimStart());
  }
}

function main() {
  console.log('PART A — Transpose a Matrix');
  const matrixA = readMatrix('Matrix A');
  if (!matrixA) {
    return;
  }
  const transposed = transposeMatrix(matrixA);
  console.log('\nOriginal Matrix:');
  displayMatrix('', matrixA);
  console.log('\nTransposed Matrix:');
  displayMatrix('', transposed);

  console.log('\nPART B — Add Two Matrices');
  const matrixB1 = readMatrix('Matrix B1');
  if (!matrixB1) {
    return;
  }
  const matrixB2 = readMatrix('Matrix B2');
  if (!matrixB2) {
    return;
  }

  if (matrixB1.length !== matrixB2.length || matrixB1[0].length !== matrixB2[0].length) {
    console.log('Error: Both matrices must have the same dimensions for addition.');
    return;
  }

  const added = addMatrices(matrixB1, matrixB2);
  console.log('\nMatrix A + Matrix B:');
  displayMatrix('', added);

  console.log('\nPART C — Multiply Two Matrices');
  const matrixC1 = readMatrix('Matrix C1');
  if (!matrixC1) {
    return;
  }
  const matrixC2 = readMatrix('Matrix C2');
  if (!matrixC2) {
    return;
  }

  if (matrixC1[0].length !== matrixC2.length) {
    console.log('Error: Number of columns in Matrix C1 must equal number of rows in Matrix C2.');
    return;
  }

  const multiplied = multiplyMatrices(matrixC1, matrixC2);
  console.log('\nMatrix C1 x Matrix C2:');
  displayMatrix('', multiplied);
}

main();

