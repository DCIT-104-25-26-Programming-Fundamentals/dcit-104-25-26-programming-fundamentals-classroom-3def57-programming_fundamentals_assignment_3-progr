// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 7
// =============================================================================
//
// TASK: Console-Based To-Do List Application
//
// Build a simple to-do list program that runs entirely in the console and
// allows the user to manage their tasks interactively using a menu.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_07_todo_list.js
//
// -----------------------------------------------------------------------------
// FEATURES YOUR PROGRAM MUST SUPPORT
// -----------------------------------------------------------------------------
//
//   1. Add a Task
//      - Prompt the user to type a task description.
//      - Add it to the array and confirm it was added.
//
//   2. View All Tasks
//      - Display all tasks currently in the array, numbered from 1.
//      - If the array is empty, print a friendly message saying so.
//
//   3. Delete a Task
//      - Show the list of tasks with their numbers.
//      - Ask the user which task number they want to remove.
//      - Remove the task and confirm the deletion.
//      - If the task number is invalid, print an error message.
//
//   4. Quit
//      - End the program with a farewell message.
//
// -----------------------------------------------------------------------------
// HOW THE MENU SHOULD LOOK
// -----------------------------------------------------------------------------
//
//   ============================
//        TO-DO LIST MENU
//   ============================
//   1. Add task
//   2. View tasks
//   3. Delete task
//   4. Quit
//   Enter your choice (1-4):
//
// -----------------------------------------------------------------------------
// EXPECTED INTERACTION EXAMPLE
// -----------------------------------------------------------------------------
//
//   Enter your choice (1-4): 1
//   Enter task: Buy groceries
//   Task added: "Buy groceries"
//
//   Enter your choice (1-4): 2
//   Your Tasks:
//   1. Buy groceries
//   2. Study for exams
//
//   Enter your choice (1-4): 3
//   Enter task number to delete: 1
//   Task "Buy groceries" has been removed.
//
//   Enter your choice (1-4): 4
//   Goodbye!
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Store tasks in a JavaScript array (e.g. let tasks = []).
// - Use a loop to keep the menu running until the user chooses to quit.
// - Each feature MUST be implemented in its own function (see scaffold below).
// - Handle invalid menu choices gracefully (print an error, do not crash).
// - To remove an item from an array by index, use: tasks.splice(index, 1)
//
//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readline = require('readline-sync')

function add_task(todo_list){
    let task = readline.question("\nEnter task: ").trim()
    if (task){
        todo_list.push(task)
        console.log(`Task added: ${task}`)
    }
        
    else{
        console.log("Task description cannot be empty!")
    }
        
}
    


function view_tasks(todo_list){
    if  (todo_list.length === 0){
        console.log("\nYour task list is empty!")
        return
    }
    console.log("\nYour Tasks:")
    for (let i = 0; i < todo_list.length; i++){
        console.log(`${i + 1}. ${todo_list[i]}`)
    }
    
}
    
function delete_task(todo_list){
    if (todo_list.length === 0){
        console.log("\nYour task list is empty! Nothing to delete.")
        return
    }
    view_tasks(todo_list)

    try{
        let task_num = parseInt(readline.question("\nEnter task number to delete: "))
        if (1 <= task_num  && task_num <= todo_list.length){
            let removed_task = todo_list.splice(task_num - 1, 1)[0]
            console.log(`Task ${removed_task} has been removed.`)
        }
        else{
            console.log("Invalid task number! Please select a valid number from the list.")
        }
    }
       
    catch (error){
        console.log("Invalid input! Please enter a valid number.")
    }
        
}
    
function display_menu(){
    console.log("      TO-DO LIST MENU       ")
    console.log("1. Add task")
    console.log("2. View tasks")
    console.log("3. Delete task")
    console.log("4. Quit")

}
    
function main(){
    let todo_list = []

    while (true){
        display_menu()
        let choice = readline.question("Enter your choice (1-4): ").trim()

        if (choice == '1'){
            add_task(todo_list)
        }
            
        else if (choice == '2'){
            view_tasks(todo_list)
        }
           
        else if (choice == '3'){
            delete_task(todo_list)
        }
            
        else if (choice == '4'){
            console.log("\nGoodbye!")
            break
        }
           
        else{
            console.log("Invalid menu choice! Please enter a number between 1 and 4.")
        }
           
    }
        
}
    

main()
