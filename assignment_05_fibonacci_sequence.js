// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 5
// =============================================================================
//
// TASK: Fibonacci Sequence Generator
//
// Write a JavaScript program with two parts:
// 1. Print the first N terms of the Fibonacci sequence.
// 2. Check whether a given number is a Fibonacci number.
//
// EXPECTED INPUT / OUTPUT EXAMPLE
//   How many terms? 7
//   Fibonacci sequence: 0 1 1 2 3 5 8
//
//   Enter a number to check: 13
//   13 is a Fibonacci number.
//
// =============================================================================

const readlineSync = require('readline-sync');

function generateFibonacciTerms(n) {
  const terms = [];
  let first = 0;
  let second = 1;

  for (let i = 0; i < n; i++) {
    terms.push(first);
    const next = first + second;
    first = second;
    second = next;
  }

  return terms;
}

function isFibonacciNumber(number) {
  if (number < 0) {
    return false;
  }

  let first = 0;
  let second = 1;

  while (first < number) {
    const next = first + second;
    first = second;
    second = next;
  }

  return first === number;
}

function main() {
  const n = readlineSync.questionInt('How many terms? ');

  if (n <= 0) {
    console.log('Error: N must be a positive integer.');
    return;
  }

  const sequence = generateFibonacciTerms(n);
  console.log(`Fibonacci sequence: ${sequence.join(' ')}`);

  const number = readlineSync.questionInt('Enter a number to check: ');
  if (isFibonacciNumber(number)) {
    console.log(`${number} is a Fibonacci number.`);
  } else {
    console.log(`${number} is NOT a Fibonacci number.`);
  }
}

main();


