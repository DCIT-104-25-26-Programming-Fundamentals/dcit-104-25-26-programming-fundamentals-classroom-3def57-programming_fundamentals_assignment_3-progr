// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 3
// =============================================================================
//
// TASK: Array Statistics Calculator
//
// Write a JavaScript program that reads a collection of numbers from the user
// and computes key statistical values using separate functions.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_03_array_statistics.js
//
// -----------------------------------------------------------------------------
// EXPECTED INPUT / OUTPUT EXAMPLE
// -----------------------------------------------------------------------------
//
//   How many numbers? 5
//   Enter number 1: 4
//   Enter number 2: 7
//   Enter number 3: 2
//   Enter number 4: 9
//   Enter number 5: 1
//
//   Results:
//   Sum:     23
//   Average: 4.6
//   Maximum: 9
//   Minimum: 1
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - You MUST implement each calculation in its own function (see scaffold).
// - You may NOT use JavaScript's built-in array methods like reduce(),
//   Math.max(), or Math.min(). Implement the logic yourself using loops.
// - N must be a positive integer. If the user enters 0 or a negative number,
//   print an error message and stop.
//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

function main() {
    function total_sum(numbers){
    total = 0
    for (let i = 0; i < numbers.length; i++){
        total += numbers[i]
    }
    return total
}
    

function average_of_sum(numbers){
    average = total_sum(numbers) / numbers.length
    return average
}
function largest_value(numbers){
    max_value = numbers[0]
    for (let i = 0; i < numbers.length; i++){
        if (numbers[i] > max_value){
            max_value = numbers[i]
        }
    }
    return max_value
}
    

function smallest_value(numbers){
    min_value = numbers[0]
    for (let i = 0; i < numbers.length; i++){
        if (numbers[i] < min_value){
            min_value = numbers[i]
        }
    }
    return min_value
}
n = readlineSync.questionInt("How many numbers?: ")

if (n <= 0){
    console.log("Error: Please enter a positive integer.")
}
    
else{
    numbers = []
    for (i = 0; i < n; i++){
        num = readlineSync.question(`Enter number ${i + 1}: `)
        numbers.push(num)
    }
    console.log("\nResults:")
    console.log("Sum: ", total_sum(numbers))
    console.log("Average: ", average_of_sum(numbers))
    console.log("Maximum: ", largest_value(numbers))
    console.log("Minimum: ", smallest_value(numbers))
}
}
main();
