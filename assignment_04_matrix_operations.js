// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 4
// =============================================================================
//
// TASK: Matrix Operations
//
// Write a JavaScript program that performs three operations on matrices:
// transpose, addition, and multiplication.
//
// EXPECTED INPUT FORMAT
//   Enter number of rows: 2
//   Enter number of columns: 3
//   Enter row 1: 1 2 3
//   Enter row 2: 4 5 6
//
// =============================================================================

const readlineSync = require('readline-sync');

function readMatrix() {
  const rows = readlineSync.questionInt('Enter number of rows: ');
  const cols = readlineSync.questionInt('Enter number of columns: ');
  const matrix = [];

  for (let i = 0; i < rows; i++) {
    const rowInput = readlineSync.question(`Enter row ${i + 1}: `);
    const row = rowInput.split(/\s+/).map(Number);
    matrix.push(row);
  }

  return matrix;
}

function displayMatrix(matrix) {
  for (let i = 0; i < matrix.length; i++) {
    let rowText = '';
    for (let j = 0; j < matrix[i].length; j++) {
      rowText += matrix[i][j] + ' ';
    }
    console.log(rowText.trim());
  }
}

function transposeMatrix(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const transposed = [];

  for (let i = 0; i < cols; i++) {
    const newRow = [];
    for (let j = 0; j < rows; j++) {
      newRow.push(matrix[j][i]);
    }
    transposed.push(newRow);
  }

  return transposed;
}

function addMatrices(matrixA, matrixB) {
  const result = [];

  for (let i = 0; i < matrixA.length; i++) {
    const row = [];
    for (let j = 0; j < matrixA[i].length; j++) {
      row.push(matrixA[i][j] + matrixB[i][j]);
    }
    result.push(row);
  }

  return result;
}

function multiplyMatrices(matrixA, matrixB) {
  const rowsA = matrixA.length;
  const colsA = matrixA[0].length;
  const colsB = matrixB[0].length;
  const result = [];

  for (let i = 0; i < rowsA; i++) {
    const newRow = [];
    for (let j = 0; j < colsB; j++) {
      let sum = 0;
      for (let k = 0; k < colsA; k++) {
        sum += matrixA[i][k] * matrixB[k][j];
      }
      newRow.push(sum);
    }
    result.push(newRow);
  }

  return result;
}

function main() {
  console.log('Matrix Operations');
  console.log('1. Transpose a matrix');
  console.log('2. Add two matrices');
  console.log('3. Multiply two matrices');
  const choice = readlineSync.questionInt('Choose an operation (1-3): ');

  if (choice === 1) {
    console.log('\nEnter matrix A:');
    const matrix = readMatrix();
    console.log('\nOriginal Matrix:');
    displayMatrix(matrix);
    console.log('\nTransposed Matrix:');
    displayMatrix(transposeMatrix(matrix));
  } else if (choice === 2) {
    console.log('\nEnter matrix A:');
    const matrixA = readMatrix();
    console.log('\nEnter matrix B:');
    const matrixB = readMatrix();

    if (matrixA.length !== matrixB.length || matrixA[0].length !== matrixB[0].length) {
      console.log('Error: Matrices must be the same size.');
      return;
    }

    console.log('\nResult:');
    displayMatrix(addMatrices(matrixA, matrixB));
  } else if (choice === 3) {
    console.log('\nEnter matrix A:');
    const matrixA = readMatrix();
    console.log('\nEnter matrix B:');
    const matrixB = readMatrix();

    if (matrixA[0].length !== matrixB.length) {
      console.log('Error: The number of columns in A must equal the number of rows in B.');
      return;
    }

    console.log('\nResult:');
    displayMatrix(multiplyMatrices(matrixA, matrixB));
  } else {
    console.log('Invalid choice.');
  }
}

main();

