// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 8
// =============================================================================
//
// TASK: Student Record Management System
//
// Build a console-based program that stores and manages student information.
// Each student is represented as a JavaScript object containing:
//
//   - name   : the student's full name  (string)
//   - id     : a unique student ID number (number, e.g. 20240001)
//   - scores : an array of scores from multiple assessments (e.g. [75, 88, 90])
//
// Example object:
//   { name: "Alice Mensah", id: 20240001, scores: [78, 85, 90] }
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_08_student_records.js
//
// -----------------------------------------------------------------------------
// FEATURES YOUR PROGRAM MUST SUPPORT
// -----------------------------------------------------------------------------
//
//   1. Add a Student
//      - Ask the user to enter the student's name and ID.
//      - Ask how many scores to enter, then collect each score one by one.
//      - Save the student object and confirm it was added.
//
//   2. Display All Students
//      - Print a formatted table showing every student's:
//          Name, ID, individual scores, and their average score.
//      - If no students have been added yet, print a message saying so.
//
//   3. Calculate Average Score for a Specific Student
//      - Ask the user to enter a student ID.
//      - Find the student and print their average score.
//      - If the ID is not found, print an error message.
//
//   4. Quit
//
// -----------------------------------------------------------------------------
// HOW THE MENU SHOULD LOOK
// -----------------------------------------------------------------------------
//
//   ================================
//      STUDENT RECORD SYSTEM MENU
//   ================================
//   1. Add student
//   2. Display all students
//   3. Calculate average score
//   4. Quit
//   Enter your choice (1-4):
//
// -----------------------------------------------------------------------------
// EXPECTED INTERACTION EXAMPLE
// -----------------------------------------------------------------------------
//
//   Enter your choice (1-4): 1
//   Student name: Alice Mensah
//   Student ID: 20240001
//   How many scores? 3
//   Enter score 1: 78
//   Enter score 2: 85
//   Enter score 3: 90
//   Student "Alice Mensah" added successfully.
//
//   Enter your choice (1-4): 3
//   Enter student ID: 20240001
//   Alice Mensah's average score: 84.33
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Store all student records in an array of objects.
// - Average scores must be displayed to 2 decimal places (use .toFixed(2)).
// - Each feature MUST be in its own function (see scaffold below).
// - Handle invalid menu choices and missing student IDs gracefully.
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

function add_student(students){
    console.log("\n--- Add Student ---")
    let name = readlineSync.question("Student name: ").trim()
    if  (!name){
        console.log("Error: Student name cannot be empty.")
        return
    }
        
    let student_id
    try{
        student_id = parseInt(readlineSync.question("Student ID: "))
        if (isNaN(student_id)) throw new Error()
    }
       
    catch (error){
        console.log("Error: Student ID must be an integer.")
        return

    }
       
    for (let s of students){
        
        if (s["id"] === student_id){
            console.log(`Error: A student with ID ${student_id} already exists.`)
            return
        }
            
    }

    let num_scores
    try{
        num_scores = parseInt(readlineSync.question("How many scores? "))
        if (isNaN(num_scores) || num_scores <= 0){
            console.log("Error: Number of scores must be greater than 0.")
            return
        }
            
    }
        
    catch (error){
        console.log("Error: Please enter a valid number.")
        return
    }
       

    let scores = []
    for (let i = 1; i <= num_scores; i++){
        while (true){
            let scoreInput = readlineSync.question(`Enter score ${i}: `);
            let score = parseFloat(scoreInput);
            
            if (!isNaN(score) && score >= 0 && score <= 100) {
                scores.push(score);
                break;
            } 
            else{
                console.log("Please enter a valid score between 0 and 100.")
            }
                    
            }       
        }   
    

    let student_record = {
        "name": name,
        "id": student_id,
        "scores": scores
    }

    students.push(student_record)
    console.log(`Student ${name} added successfully.`)
}

function display_all_students(students){
    if (students.length === 0){
        console.log("\nNo student records found.")
        return
    }
        

    console.log("\n" + "-".repeat(60))
    console.log(`${'Name'.padEnd(20)} ${'ID'.padEnd(12)} ${'Scores'.padEnd(15)} ${'Average'.padEnd(8)}`)
    console.log("-".repeat(60))

    for (let s of students){
        let scores_str = s.scores.map(sc => (Number.isInteger(sc) ? sc : sc.toFixed(1))).join(", ")
        let total = s.scores.reduce((sum, current) => sum + current, 0)
        let avg = s.scores.length > 0 ? (total / s.scores.length).toFixed(2) : "0.00"

        console.log(`${s.name.padEnd(20)} ${s.id.toString().padEnd(12)} ${scores_str.padEnd(15)} ${avg.padEnd(8)}`)
    
    }
    console.log("-".repeat(60))   
}
    

    
function calculate_student_average(students){
    if (students.length === 0){
        console.log("\nNo student records found.")
        return
    }

    let search_id
    try{
        search_id = parseInt(readlineSync.question("\nEnter student ID: "))
        if (isNaN(search_id)) throw new Error()
    }
        
    catch (error){
        console.log("Error: Invalid ID format. Must be an integer.")
        return
    }
        

    for (let s of students){
        if (s["id"] === search_id){
            let total = s.scores.reduce((sum, current) => sum + current, 0)
            let avg = s.scores.length > 0 ? (total / s.scores.length).toFixed(2) : "0.00"
            console.log(`${s.name}'s average score: ${avg}`)
            return
        }
            
    }
    console.log(`Error: Student with ID ${search_id} was not found.`)
}


function display_menu(){
    console.log("   STUDENT RECORD SYSTEM MENU   ")
    console.log("1. Add student")
    console.log("2. Display all students")
    console.log("3. Calculate average score")
    console.log("4. Quit")
}
   
function main(){
    let students = []

    while (true){
        display_menu()
        let choice = readlineSync.question("Enter your choice (1-4): ").trim()

        if (choice == '1'){
            add_student(students)
        }
            
        else if (choice == '2'){
            display_all_students(students)
        }
           
        else if (choice == '3'){
            calculate_student_average(students)
        }
            
        else if (choice == '4'){
            console.log("\nExiting program. Goodbye!")
            break
        }
           
        else{
            console.log("Invalid menu choice! Please enter a number between 1 and 4.")
        }
            
    }
}

main()
