// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 6
// =============================================================================
//
// TASK: Multiplication Table Generator
//
// Write a JavaScript program that generates multiplication tables using loops
// and functions.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_06_multiplication_table.js
//
// -----------------------------------------------------------------------------
// PART A — Single Table
// -----------------------------------------------------------------------------
// - Ask the user to enter a number.
// - Print the multiplication table for that number from 1 to 12.
//
// Expected output (if user enters 5):
//
//   Multiplication Table for 5:
//   5  x  1  =  5
//   5  x  2  =  10
//   5  x  3  =  15
//   ...
//   5  x  12 =  60
//
// -----------------------------------------------------------------------------
// PART B — Bonus: Tables from 1 to N
// -----------------------------------------------------------------------------
// - Ask the user to enter a number N.
// - Print the full multiplication table for every number from 1 to N.
// - Add a separator line (e.g. "---") between each table.
//
// Expected output (if user enters 3):
//
//   Multiplication Table for 1:
//   1  x  1  =  1
//   ...
//   1  x  12 =  12
//   ---------------------------
//   Multiplication Table for 2:
//   2  x  1  =  2
//   ...
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - N must be a positive integer. If the user enters an invalid value,
//   print an error message and stop.
// - Each part must be in its own function (see scaffold below).
// - Complete Part A before attempting Part B.

//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

function print_single_table(number){
    if (isNaN(number) || number <= 0){
        console.log("Error: Please enter a positive integer.")
        return
    }
       

    console.log(`Multiplication Table for ${number}:`)
    for (let i = 1; i <= 12; i++){
        const formattedNumber = number.toString().padStart(2, ' ')
        const formattedI = i.toString().padStart(2, ' ')
        const product = (number * i).toString().padStart(3, ' ')
        console.log(`${formattedNumber}  x ${formattedI}  = ${product}`)
    }
}


function print_tables_up_to(n){
    if (isNaN(n) || n <= 0){
        console.log("Error: Please enter a positive integer.")
        return
    }
        

    for (let num = 1; num <= n; num++){
        console.log(`Multiplication Table for ${num}:`)
        for (let i = 1; i <= 12; i++){
            const formattedNum = num.toString().padStart(2, ' ')
            const formattedI = i.toString().padStart(2, ' ')
            const product = (num * i).toString().padStart(3, ' ')
            console.log(`${formattedNum}  x ${formattedI}  = ${product}`)
        }
        if (num < n){
            console.log(`-`.repeat(27))
        }
    }     
}

function main(){
     
    console.log("      MULTIPLICATION TABLES PROGRAM       ")

    const input1 = readlineSync.question("Enter a number: ");
    const user_num = parseInt(input1, 10);
    print_single_table(user_num);
      
    console.log("\n" + "=".repeat(40))
    
    const input2 = readlineSync.question("Enter a number N: ");
    const limit_num = parseInt(input2, 10);
    print_tables_up_to(limit_num);
}
    
main();