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

function displayMatrix(matrix) {
    for (let i = 0; i < matrix.length; i++) {
        console.log(matrix[i].join(" "));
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

function addMatrices(A, B) {
    const result = [];

    for (let i = 0; i < A.length; i++) {
        result[i] = [];

        for (let j = 0; j < A[i].length; j++) {
            result[i][j] = A[i][j] + B[i][j];
        }
    }

    return result;
}

function multiplyMatrices(A, B) {
    const rowsA = A.length;
    const colsA = A[0].length;
    const colsB = B[0].length;

    const result = [];

    for (let i = 0; i < rowsA; i++) {
        result[i] = [];

        for (let j = 0; j < colsB; j++) {
            result[i][j] = 0;

            for (let k = 0; k < colsA; k++) {
                result[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    return result;
}

function readMatrix(rows, cols, name) {
    const matrix = [];

    console.log("\nEnter values for Matrix " + name + ":");

    for (let i = 0; i < rows; i++) {
        const row = readlineSync.question("Enter row " + (i + 1) + ": ");
        matrix[i] = row.split(" ").map(Number);
    }

    return matrix;
}

function main() {
    const rows = readlineSync.questionInt("Enter number of rows: ");
    const cols = readlineSync.questionInt("Enter number of columns: ");

    if (rows <= 0 || cols <= 0) {
        console.log("Error: Matrix dimensions must be positive.");
        return;
    }

    // Part A — Transpose
    const matrix = readMatrix(rows, cols, "A");

    console.log("\nOriginal Matrix:");
    displayMatrix(matrix);

    const transpose = transposeMatrix(matrix);

    console.log("\nTransposed Matrix:");
    displayMatrix(transpose);

    // Part B — Addition
    const A = readMatrix(rows, cols, "A");
    const B = readMatrix(rows, cols, "B");

    const sum = addMatrices(A, B);

    console.log("\nMatrix Addition Result:");
    displayMatrix(sum);

    // Part C — Multiplication
    const rowsB = readlineSync.questionInt(
        "\nEnter number of rows for Matrix B (for multiplication): "
    );
    const colsB = readlineSync.questionInt(
        "Enter number of columns for Matrix B: "
    );

    if (cols !== rowsB) {
        console.log(
            "Error: Number of columns in Matrix A must equal number of rows in Matrix B."
        );
        return;
    }

    const matrixA = readMatrix(rows, cols, "A");
    const matrixB = readMatrix(rowsB, colsB, "B");

    const product = multiplyMatrices(matrixA, matrixB);

    console.log("\nMatrix Multiplication Result:");
    displayMatrix(product);
}

main();