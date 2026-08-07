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


const readlineSync = require('readline-sync');

function printFibonacciTerms(n) {
  const sequence = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    sequence.push(a);
    const next = a + b;
    a = b;
    b = next;
  }

  console.log(`Fibonacci sequence: ${sequence.join(' ')}`);
}

function isFibonacciNumber(num) {
  let a = 0, b = 1;

  if (num === 0) {
    return true;
  }

  while (a <= num) {
    if (a === num) {
      return true;
    }
    const next = a + b;
    a = b;
    b = next;
  }

  return false;
}

function main() {
  const n = readlineSync.questionInt("How many terms? ");

  if (n <= 0) {
    console.log("Error: N must be a positive integer.");
    return;
  }

  printFibonacciTerms(n);

  const num = readlineSync.questionInt("Enter a number to check: ");

  if (isFibonacciNumber(num)) {
    console.log(`${num} is a Fibonacci number.`);
  } else {
    console.log(`${num} is NOT a Fibonacci number.`);
  }
}

main();

Message collapsed
javascript
const readlineSync = require('readline-sync');

function printSingleTable(num) {
  console.log(`Multiplication Table for ${num}:`);
  for (let i = 1; i <= 12; i++) {
    console.log(`${num}  x  ${i}  =  ${num * i}`);
  }
}

function printTablesUpToN(n) {
  for (let num = 1; num <= n; num++) {
    printSingleTable(num);
    console.log('---------------------------');
  }
}

function main() {
  const num = readlineSync.questionInt("Enter a number: ");

  if (num <= 0) {
    console.log("Error: Number must be a positive integer.");
    return;
  }

  printSingleTable(num);

  const n = readlineSync.questionInt("\nEnter N for tables 1 to N: ");

  if (n <= 0) {
    console.log("Error: N must be a positive integer.");
    return;
  }

  printTablesUpToN(n);
}

main();

Message collapsed
javascript
const readlineSync = require('readline-sync');

let tasks = [];

function addTask() {
  const task = readlineSync.question("Enter task: ");
  tasks.push(task);
  console.log(`Task added: "${task}"`);
}

function viewTasks() {
  if (tasks.length === 0) {
    console.log("Your task list is empty.");
    return;
  }

  console.log("Your Tasks:");
  for (let i = 0; i < tasks.length; i++) {
    console.log(`${i + 1}. ${tasks[i]}`);
  }
}

function deleteTask() {
  if (tasks.length === 0) {
    console.log("Your task list is empty.");
    return;
  }

  viewTasks();
  const num = readlineSync.questionInt("Enter task number to delete: ");
  const index = num - 1;

  if (index < 0 || index >= tasks.length) {
    console.log("Error: Invalid task number.");
    return;
  }

  const removed = tasks[index];
  tasks.splice(index, 1);
  console.log(`Task "${removed}" has been removed.`);
}

function showMenu() {
  console.log("\n============================");
  console.log("     TO-DO LIST MENU");
  console.log("============================");
  console.log("1. Add task");
  console.log("2. View tasks");
  console.log("3. Delete task");
  console.log("4. Quit");
}

function main() {
  let running = true;

  while (running) {
    showMenu();
    const choice = readlineSync.questionInt("Enter your choice (1-4): ");

    if (choice === 1) {
      addTask();
    } else if (choice === 2) {
      viewTasks();
    } else if (choice === 3) {
      deleteTask();
    } else if (choice === 4) {
      console.log("Goodbye!");
      running = false;
    } else {
      console.log("Error: Invalid choice. Please enter 1-4.");
    }
  }
}

main();


