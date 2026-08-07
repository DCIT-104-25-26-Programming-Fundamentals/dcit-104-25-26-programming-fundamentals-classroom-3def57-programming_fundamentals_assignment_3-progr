// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 6
// =============================================================================
//
// TASK: Multiplication Table Generator
//
// Write a JavaScript program that generates multiplication tables using loops
// and functions.
//
// EXPECTED INPUT / OUTPUT EXAMPLE
//   Enter a number: 5
//   Multiplication Table for 5:
//   5 x 1 = 5
//   ...
//   5 x 12 = 60
//
//   Enter a number N: 3
//   Multiplication Table for 1:
//   ...
//
// =============================================================================

const readlineSync = require('readline-sync');

function printSingleTable(number) {
  console.log(`Multiplication Table for ${number}:`);
  for (let i = 1; i <= 12; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
  }
}

function printTablesUpToN(n) {
  for (let i = 1; i <= n; i++) {
    console.log(`Multiplication Table for ${i}:`);
    for (let j = 1; j <= 12; j++) {
      console.log(`${i} x ${j} = ${i * j}`);
    }
    if (i < n) {
      console.log('---------------------------');
    }
  }
}

function main() {
  const number = readlineSync.questionInt('Enter a number: ');
  if (number <= 0) {
    console.log('Error: N must be a positive integer.');
    return;
  }

  printSingleTable(number);

  const n = readlineSync.questionInt('Enter a number N: ');
  if (n <= 0) {
    console.log('Error: N must be a positive integer.');
    return;
  }

  printTablesUpToN(n);
}

main();


