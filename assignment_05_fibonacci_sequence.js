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

function printFibonacciSequence(n) {
    if (n <= 0) {
        console.log('Error: N must be a positive integer.');
        return;
    }

    let a = 0, b = 1;
    let sequence = [a];

    if (n > 1) {
        sequence.push(b);
    }

    for (let i = 2; i < n; i++) {
        let c = a + b;
        sequence.push(c);
        a = b;
        b = c;
    }

    console.log(`Fibonacci sequence: ${sequence.join(' ')}`);
}

// Function to check if a number is a Fibonacci number
function isFibonacciNumber(num) {
    if (num < 0) {
        return false;
    }
    if (num === 0) {
        return true;
    }
    let a = 0, b = 1;
    while (b < num) {
        let c = a + b;
        a = b;
        b = c;
    }
    return b === num;
}
// Main function to run the program
function main() {
    // Part A: Print the first N terms of the Fibonacci sequence
    const n = readlineSync.questionInt('How many terms? ');
    printFibonacciSequence(n);
    // Part B: Check if a number belongs to the Fibonacci sequence  
    const numberToCheck = readlineSync.questionInt('Enter a number to check: ');
    if (isFibonacciNumber(numberToCheck)) {
        console.log(`${numberToCheck} is a Fibonacci number.`);
    } else {
        console.log(`${numberToCheck} is NOT a Fibonacci number.`);
    }
}
main();
