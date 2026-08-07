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

function readMatrix(rows, cols, name = 'Matrix') {
    console.log(`Enter elements for ${name} (${rows}x${cols})`);
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        while (true) {
            const line = readlineSync.question(`Enter row ${i + 1} (${cols} space-separated numbers): `).trim();
            const parts = line.split(/\s+/).filter(Boolean);
            if (parts.length !== cols) {
                console.log(`Invalid input! Please enter exactly ${cols} numbers.`);
                continue;
            }
            const row = parts.map(p => {
                const num = Number(p);
                return Number.isNaN(num) ? null : num;
            });
            if (row.some(v => v === null)) {
                console.log('All entries must be valid numbers.');
                continue;
            }
            matrix.push(row);
            break;
        }
    }
    return matrix;
}

function formatValue(n) {
    return Number.isInteger(n) ? String(n) : n.toFixed(2);
}

function displayMatrix(matrix, title = 'Matrix') {
    console.log(`\n${title}:`);
    if (!matrix || matrix.length === 0) {
        console.log('(empty)');
        return;
    }
    const rows = matrix.length;
    const cols = matrix[0].length;
    const widths = Array(cols).fill(0);
    const strMatrix = Array(rows).fill(null).map(() => Array(cols).fill(''));
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const s = formatValue(matrix[i][j]);
            strMatrix[i][j] = s;
            widths[j] = Math.max(widths[j], s.length);
        }
    }
    for (let i = 0; i < rows; i++) {
        const rowStr = [];
        for (let j = 0; j < cols; j++) {
            rowStr.push(strMatrix[i][j].padStart(widths[j]));
        }
        console.log(rowStr.join(' '));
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

function addMatrices(a, b) {
    const rows = a.length;
    const cols = a[0].length;
    const result = [];
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < cols; j++) {
            row.push(a[i][j] + b[i][j]);
        }
        result.push(row);
    }
    return result;
}

function multiplyMatrices(a, b) {
    const rowsA = a.length;
    const colsA = a[0].length;
    const colsB = b[0].length;
    const result = [];
    for (let i = 0; i < rowsA; i++) {
        const row = [];
        for (let j = 0; j < colsB; j++) {
            let sum = 0;
            for (let k = 0; k < colsA; k++) {
                sum += a[i][k] * b[k][j];
            }
            row.push(sum);
        }
        result.push(row);
    }
    return result;
}

function promptInt(prompt) {
    while (true) {
        const v = readlineSync.question(prompt);
        const n = parseInt(v, 10);
        if (!Number.isNaN(n) && n > 0) return n;
        console.log('Please enter a positive integer.');
    }
}

function main() {
    console.log('       DCIT 104: MATRIX OPERATIONS        ');

    const m = promptInt('Enter number of rows (M): ');
    const n = promptInt('Enter number of columns (N): ');
    const matrix = readMatrix(m, n, 'Original Matrix');
    displayMatrix(matrix, 'Original Matrix');
    const transposed = transposeMatrix(matrix);
    displayMatrix(transposed, 'Transposed Matrix');

    const m_add = promptInt('Enter number of rows for both matrices: ');
    const n_add = promptInt('Enter number of columns for both matrices: ');
    const matA = readMatrix(m_add, n_add, 'Matrix A');
    const matB = readMatrix(m_add, n_add, 'Matrix B');
    displayMatrix(matA, 'Matrix A');
    displayMatrix(matB, 'Matrix B');
    const sum = addMatrices(matA, matB);
    displayMatrix(sum, 'Sum (A + B)');

    console.log('\n' + '-'.repeat(40));
    console.log('Note: Matrix A size (M x N), Matrix B size (N x P)');

    const m_mult = promptInt('Enter rows for Matrix A (M): ');
    const n_mult = promptInt('Enter columns for Matrix A / rows for Matrix B (N): ');
    const p_mult = promptInt('Enter columns for Matrix B (P): ');
    const matMultA = readMatrix(m_mult, n_mult, 'Matrix A');
    const matMultB = readMatrix(n_mult, p_mult, 'Matrix B');
    displayMatrix(matMultA, 'Matrix A');
    displayMatrix(matMultB, 'Matrix B');
    const product = multiplyMatrices(matMultA, matMultB);
    displayMatrix(product, 'Product (A x B)');
}

main();
