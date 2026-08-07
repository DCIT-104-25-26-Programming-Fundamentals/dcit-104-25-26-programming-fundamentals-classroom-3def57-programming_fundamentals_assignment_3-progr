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


function getStats(numbers) {
  if (!numbers.length) return {};

  const sortedNums = numbers.slice().sort((a, b) => a - b);
  let total = 0;
  
  for (let val of sortedNums) {
    total += val;
  }
  
  const meanVal = total / sortedNums.length;
  const len = sortedNums.length;
  const medianVal = len % 2 === 0 
    ? (sortedNums[len / 2 - 1] + sortedNums[len / 2]) / 2 
    : sortedNums[Math.floor(len / 2)];

  let sqDiffSum = 0;
  for (let val of sortedNums) {
    sqDiffSum += Math.pow(val - meanVal, 2);
  }
  const stdDeviation = Math.sqrt(sqDiffSum / len);

  return {
    totalElements: len,
    minimum: sortedNums[0],
    maximum: sortedNums[len - 1],
    sum: total,
    average: Math.round(meanVal * 100) / 100,
    median: medianVal,
    stdDev: Math.round(stdDeviation * 100) / 100
  };
}

const dataSet = [14, 8, 22, 5, 19, 31, 14, 27];
console.log(getStats(dataSet));