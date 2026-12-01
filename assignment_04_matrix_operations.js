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
/*
Name: Isabella Naa Dedei Godson-Amamoo
ID: 22488850
 Department: Computer Science
 Date : 26th June,2026
 Assignment FOUR
*/
const readlineSync = require('readline-sync');

function readMatrix(rows, cols, name = 'Matrix') {
  const matrix = [];

  for (let i = 0; i < rows; i++) {
    const rowInput = readlineSync.question(`Enter row ${i + 1}: `);
    const row = rowInput.trim().split(' ').map(Number);

    if (row.length !== cols || row.some(Number.isNaN)) {
      console.log('Error: Invalid row input.');
      return null;
    }

    matrix.push(row);
  }

  return matrix;
}

function displayMatrix(matrix) {
  for (let i = 0; i < matrix.length; i++) {
    let line = '';
    for (let j = 0; j < matrix[i].length; j++) {
      line += matrix[i][j].toString().padStart(4, ' ');
    }
    console.log(line.trimStart());
  }
}

function transposeMatrix(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result = [];

  for (let j = 0; j < cols; j++) {
    result[j] = [];
    for (let i = 0; i < rows; i++) {
      result[j][i] = matrix[i][j];
    }
  }

  return result;
}

function addMatrices(a, b) {
  const result = [];

  for (let i = 0; i < a.length; i++) {
    result[i] = [];
    for (let j = 0; j < a[0].length; j++) {
      result[i][j] = a[i][j] + b[i][j];
    }
  }

  return result;
}

function multiplyMatrices(a, b) {
  const result = [];
  const rowsA = a.length;
  const colsA = a[0].length;
  const colsB = b[0].length;

  for (let i = 0; i < rowsA; i++) {
    result[i] = [];
    for (let j = 0; j < colsB; j++) {
      let sum = 0;
      for (let k = 0; k < colsA; k++) {
        sum += a[i][k] * b[k][j];
      }
      result[i][j] = sum;
    }
  }

  return result;
}

function main() {
  console.log('PART A — Transpose a Matrix');
  let rows = readlineSync.questionInt('Enter number of rows: ');
  let cols = readlineSync.questionInt('Enter number of columns: ');

  let matrix = readMatrix(rows, cols);
  if (!matrix) return;

  console.log('\nOriginal Matrix:');
  displayMatrix(matrix);

  console.log('\nTransposed Matrix:');
  displayMatrix(transposeMatrix(matrix));

  console.log('\nPART B — Add Two Matrices');
  rows = readlineSync.questionInt('Enter number of rows: ');
  cols = readlineSync.questionInt('Enter number of columns: ');

  console.log('Enter first matrix:');
  const matrix1 = readMatrix(rows, cols);
  if (!matrix1) return;

  console.log('Enter second matrix:');
  const matrix2 = readMatrix(rows, cols);
  if (!matrix2) return;

  console.log('\nMatrix 1:');
  displayMatrix(matrix1);
  console.log('\nMatrix 2:');
  displayMatrix(matrix2);
  console.log('\nSum:');
  displayMatrix(addMatrices(matrix1, matrix2));

  console.log('\nPART C — Multiply Two Matrices');
  const rowsA = readlineSync.questionInt('Enter number of rows for Matrix A: ');
  const colsA = readlineSync.questionInt('Enter number of columns for Matrix A: ');
  const rowsB = readlineSync.questionInt('Enter number of rows for Matrix B: ');
  const colsB = readlineSync.questionInt('Enter number of columns for Matrix B: ');

  if (colsA !== rowsB) {
    console.log('Error: Number of columns in Matrix A must equal number of rows in Matrix B.');
    return;
  }

  console.log('Enter Matrix A:');
  const matrixA = readMatrix(rowsA, colsA);
  if (!matrixA) return;

  console.log('Enter Matrix B:');
  const matrixB = readMatrix(rowsB, colsB);
  if (!matrixB) return;

  console.log('\nMatrix A:');
  displayMatrix(matrixA);
  console.log('\nMatrix B:');
  displayMatrix(matrixB);
  console.log('\nProduct:');
  displayMatrix(multiplyMatrices(matrixA, matrixB));
}

main();

