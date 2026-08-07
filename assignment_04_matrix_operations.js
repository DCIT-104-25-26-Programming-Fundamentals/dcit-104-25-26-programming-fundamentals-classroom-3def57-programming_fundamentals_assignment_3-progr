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
function readMatrix(rows, cols) {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        const row = readlineSync.question(`Enter row ${i + 1}: `).split(' ').map(Number);
        if (row.length !== cols) {
            console.error('Invalid number of columns.');
            process.exit(1);
        }
        matrix.push(row);
    }
    return matrix;
}

function printMatrix(matrix) {
    for (const row of matrix) {
        console.log(row.join(' '));
    }
}

function transposeMatrix(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const transposed = [];
    for (let j = 0; j < cols; j++) {
        const newRow = [];
        for (let i = 0; i < rows; i++) {
            newRow.push(matrix[i][j]);
        }
        transposed.push(newRow);
    }
    return transposed;
}

function addMatrices(matrixA, matrixB) {
    const rows = matrixA.length;
    const cols = matrixA[0].length;
    const sumMatrix = [];
    for (let i = 0; i < rows; i++) {
        const newRow = [];
        for (let j = 0; j < cols; j++) {
            newRow.push(matrixA[i][j] + matrixB[i][j]);
        }
        sumMatrix.push(newRow);
    }
    return sumMatrix;
}

function multiplyMatrices(matrixA, matrixB) {
    const rowsA = matrixA.length;
    const colsA = matrixA[0].length;
    const rowsB = matrixB.length;
    const colsB = matrixB[0].length;

    if (colsA !== rowsB) {
        console.error('Number of columns in A must equal number of rows in B.');
        process.exit(1);
    }

    const productMatrix = [];
    for (let i = 0; i < rowsA; i++) {
        const newRow = [];
        for (let j = 0; j < colsB; j++) {
            let sum = 0;
            for (let k = 0; k < colsA; k++) {
                sum += matrixA[i][k] * matrixB[k][j];
            }
            newRow.push(sum);
        }
        productMatrix.push(newRow);
    }
    return productMatrix;
}

function main() {
    // Part A: Transpose a Matrix
    const rowsA = readlineSync.questionInt('Enter number of rows for matrix A: ');
    const colsA = readlineSync.questionInt('Enter number of columns for matrix A: ');
    const matrixA = readMatrix(rowsA, colsA);
    console.log('Original Matrix A:');
    printMatrix(matrixA);
    const transposedA = transposeMatrix(matrixA);
    console.log('Transposed Matrix A:');
    printMatrix(transposedA);

    // Part B: Add Two Matrices
    const rowsB = readlineSync.questionInt('Enter number of rows for matrix B (same as A): ');
    const colsB = readlineSync.questionInt('Enter number of columns for matrix B (same as A): ');
    if (rowsB !== rowsA || colsB !== colsA) {
        console.error('Matrix B must have the same dimensions as Matrix A.');
        process.exit(1);
    }
    const matrixB = readMatrix(rowsB, colsB);
    console.log('Matrix B:');
    printMatrix(matrixB);
    const sumMatrix = addMatrices(matrixA, matrixB);
    console.log('Sum of Matrix A and B:');
    printMatrix(sumMatrix);

    // Part C: Multiply Two Matrices
    const rowsC = readlineSync.questionInt('Enter number of rows for matrix C (same as A): ');
    const colsC = readlineSync.questionInt('Enter number of columns for matrix C: ');
    if (rowsC !== rowsA) {
        console.error('Matrix C must have the same number of rows as Matrix A.');
        process.exit(1);
    }
    const matrixC = readMatrix(rowsC, colsC);
    console.log('Matrix C:');
    printMatrix(matrixC);
    const productMatrix = multiplyMatrices(matrixA, matrixC);
    console.log('Product of Matrix A and C:');
    printMatrix(productMatrix);
}

main();
