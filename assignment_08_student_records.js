// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 8
// =============================================================================
//
// TASK: Student Record Management System
//
// Build a console-based program that stores and manages student information.
// Each student should have a name, ID, and scores.
//
// EXPECTED MENU
//   1. Add student
//   2. Display all students
//   3. Calculate average score
//   4. Quit
//
// =============================================================================

const readlineSync = require('readline-sync');

function calculateAverage(scores) {
  let sum = 0;
  for (let i = 0; i < scores.length; i++) {
    sum += scores[i];
  }
  return sum / scores.length;
}

function addStudent(students) {
  const name = readlineSync.question('Student name: ');
  const id = readlineSync.questionInt('Student ID: ');
  const count = readlineSync.questionInt('How many scores? ');
  const scores = [];

  for (let i = 0; i < count; i++) {
    scores.push(readlineSync.questionInt(`Enter score ${i + 1}: `));
  }

  students.push({ name, id, scores });
  console.log(`Student "${name}" added successfully.`);
}

function displayStudents(students) {
  if (students.length === 0) {
    console.log('No students have been added yet.');
    return;
  }

  console.log('Name                ID         Scores           Average');
  console.log('-----------------------------------------------------------');
  for (let i = 0; i < students.length; i++) {
    const student = students[i];
    const average = calculateAverage(student.scores).toFixed(2);
    console.log(`${student.name.padEnd(20)} ${String(student.id).padEnd(10)} ${student.scores.join(', ').padEnd(15)} ${average}`);
  }
}

function calculateAverageForStudent(students) {
  const id = readlineSync.questionInt('Enter student ID: ');

  for (let i = 0; i < students.length; i++) {
    if (students[i].id === id) {
      const average = calculateAverage(students[i].scores).toFixed(2);
      console.log(`${students[i].name}'s average score: ${average}`);
      return;
    }
  }

  console.log('Error: Student ID not found.');
}

function main() {
  const students = [];

  while (true) {
    console.log('\n===============================');
    console.log('STUDENT RECORD SYSTEM MENU');
    console.log('===============================');
    console.log('1. Add student');
    console.log('2. Display all students');
    console.log('3. Calculate average score');
    console.log('4. Quit');
    const choice = readlineSync.questionInt('Enter your choice (1-4): ');

    if (choice === 1) {
      addStudent(students);
    } else if (choice === 2) {
      displayStudents(students);
    } else if (choice === 3) {
      calculateAverageForStudent(students);
    } else if (choice === 4) {
      console.log('Goodbye!');
      break;
    } else {
      console.log('Error: Invalid choice.');
    }
  }
}

main();


