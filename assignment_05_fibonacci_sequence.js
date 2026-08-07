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

readlineSync = require('readline-sync');

function print_fibonacci(n){
    if (n <= 0){
        console.log("Error: Please enter a positive integer greater than 0.");
        return;
    }
        

    let sequence = [];
    let [a, b] = [0, 1];

    for (let i = 0; i < n; i++){
        sequence.push(a);
        [a, b] = [b, a + b];
    }
    console.log("Fibonacci sequence:", sequence.join(" "));
}


function is_fibonacci(num){
    if (num < 0){
        console.log(`${num} is NOT a Fibonacci number.`);
        return;
    }

    if (num === 0){
        console.log("0 is a Fibonacci number.");
        return;
    }
        

    let [a, b] = [0, 1];

    while (b < num){
        [a, b] = [b, a + b];
    }

    if (b === num || a === num){
        console.log(`${num} is a Fibonacci number.`);
    }
    else{
        console.log(`${num} is NOT a Fibonacci number.`);
    }
}


function program_Fabionacci(){
    console.log("           FIBONACCI PROGRAM              ");


    console.log("\n Print First N Terms ");
    const input1 = readlineSync.question("How many terms? ");
    const n_terms = parseInt(input1, 10);

    if (isNaN(n_terms)) {
        console.log("Error: Invalid input. Please enter an integer.");
    } else {
        print_fibonacci(n_terms);
    }
    
    console.log("\n" + " - ".repeat(40));
    console.log(" Check Sequence Membership ");
    
    const input2 = readlineSync.question("Enter a number to check: ");
    const check_num = parseInt(input2, 10);

    if (isNaN(check_num)) {
        console.log("Error: Invalid input. Please enter an integer.");
    } else {
        is_fibonacci(check_num);
    }
}

function main() {
    program_Fabionacci();
}

main();