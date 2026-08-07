// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 1
// =============================================================================
//
// TASK: Prime Number Checker
//
// Write a JavaScript program that checks whether a given number is prime.
//
// A prime number is a whole number greater than 1 that has no divisors
// other than 1 and itself (e.g., 2, 3, 5, 7, 11, 13 ...).
//
// EXPECTED INPUT / OUTPUT EXAMPLES
//   Enter a number: 7
//   7 is a prime number.
//
//   Enter a number: 10
//   10 is NOT a prime number.
//
//   Enter a number: 1
//   1 is NOT a prime number.
//
// =============================================================================

const readlineSync = require('readline-sync');

function isPrime(number) {
  if (number < 2) {
    return false;
  }

  for (let i = 2; i * i <= number; i++) {
    if (number % i === 0) {
      return false;
    }
  }

  return true;
}

function main() {
  const number = readlineSync.questionInt('Enter a number: ');
  const result = isPrime(number)
    ? `${number} is a prime number.`
    : `${number} is NOT a prime number.`;

  console.log(result);
}

main();


