// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 9
// =============================================================================
//
// TASK: Console-Based Simple Calculator
//
// Build a calculator program that runs in the console and performs basic
// arithmetic operations based on the user's input.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_09_simple_calculator.js
//
// -----------------------------------------------------------------------------
// OPERATIONS YOUR CALCULATOR MUST SUPPORT
// -----------------------------------------------------------------------------
//
//   1. Addition          ( + )    e.g.  10 + 3  =  13
//   2. Subtraction       ( - )    e.g.  10 - 3  =  7
//   3. Multiplication    ( * )    e.g.  10 * 3  =  30
//   4. Division          ( / )    e.g.  10 / 3  =  3.33
//   5. Modulus           ( % )    e.g.  10 % 3  =  1  (remainder)
//   6. Exponentiation    ( ** )   e.g.  2 ** 8  =  256
//   7. Quit
//
// -----------------------------------------------------------------------------
// HOW THE MENU SHOULD LOOK
// -----------------------------------------------------------------------------
//
//   ============================
//        SIMPLE CALCULATOR
//   ============================
//   1. Addition
//   2. Subtraction
//   3. Multiplication
//   4. Division
//   5. Modulus
//   6. Exponentiation
//   7. Quit
//   Select an operation (1-7):
//
// -----------------------------------------------------------------------------
// EXPECTED INTERACTION EXAMPLE
// -----------------------------------------------------------------------------
//
//   Select an operation (1-7): 4
//   Enter first number : 10
//   Enter second number: 3
//   Result: 10 / 3 = 3.33
//
//   Select an operation (1-7): 4
//   Enter first number : 5
//   Enter second number: 0
//   Error: Cannot divide by zero.
//
//   Select an operation (1-7): 7
//   Goodbye!
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Each arithmetic operation MUST be written as its own function.
// - Use a loop so the calculator keeps running until the user selects Quit.
// - Division by zero must be caught and handled with a clear error message
//   (do NOT let the program crash).
// - Display results to 2 decimal places using .toFixed(2).
// - Handle invalid menu choices gracefully.
//

//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readline = require('readline-sync');

function add(num1, num2){
    return num1 + num2
}
   
function subtract(num1, num2){
    return num1 - num2
}
   
function multiply(num1, num2){
    return num1 * num2
}
    
function divide(num1, num2){
    if (num2 === 0){
        return "Error: Cannot divide by zero."
    }
    let result = num1 / num2
    return Number.isInteger(result) ? result : parseFloat(result.toFixed(2))
}
   
function modulus(num1, num2){
    if (num2 === 0){
        return "Error: Cannot perform modulus by zero."
    }
    return num1 % num2
}
    
function power(num1, num2){
    return num1 ** num2
}
    
function display_menu(){
    console.log("      SIMPLE CALCULATOR     ")
    console.log("1. Addition")
    console.log("2. Subtraction")
    console.log("3. Multiplication")
    console.log("4. Division")
    console.log("5. Modulus")
    console.log("6. Exponentiation")
    console.log("7. Quit")
}
   
function get_number_input(prompt){
    while (true){
        let input = readline.question(prompt)
        let num = parseFloat(input)

        if ((!isNaN(num)) && input.trim() !== ''){
            return num
        }
        console.log("Invalid input! Please enter a valid number.")
    }
}


function main(){
    while (true){
        display_menu()
        let choice = readline.question("Select an operation (1-7): ").trim()

        if (choice === '7'){
            console.log("\nGoodbye!")
            break
        }

            
        if (['1', '2', '3', '4', '5', '6'].includes(choice)){
           let num1 = get_number_input("Enter first number : ")
           let num2 = get_number_input("Enter second number: ")

           let res
           let op_symbol
           if (choice === '1'){
                res = add(num1, num2)
                op_symbol = "+"
            }
                
            else if (choice === '2'){
                res = subtract(num1, num2)
                op_symbol = "-"
            }
                
            else if (choice === '3'){
                res = multiply(num1, num2)
                op_symbol = "*"
            }
                
            else if (choice === '4'){
                res = divide(num1, num2)
                op_symbol = "/"
            }
                
            else if (choice === '5'){
                res = modulus(num1, num2)
                op_symbol = "%"
            }
                
            else if (choice === '6'){
                res = power(num1, num2)
                op_symbol = "**"
            }
               
             
            if (typeof res === 'string'){
                console.log(res)
            }
            else if (typeof res === 'number'){
                let n1_str = Number.isInteger(num1) ? parseInt(num1) : num1
                let n2_str = Number.isInteger(num2) ? parseInt(num2) : num2
                let res_str = Number.isInteger(res) ? parseInt(res) : res
                
                console.log(`Result: ${n1_str} ${op_symbol} ${n2_str} = ${res_str}`)
            }
        }
           
        else{
            console.log("Invalid choice! Please select a valid operation (1-7).")
        }
           
    }
        
}
    
main()