// 🟢 Question 1 – Find the Largest Number in an Array
// Interview Topic: Arrays, loops, conditional statements, comparison.
// Given:
// let numbers = [10, 45, 23, 89, 56, 12, 100, 34];
// Requirements:
// 1. Find the largest number in the array.
// 2. Use a for loop.
// 3. Do not use Math.max().
// 4. Store the largest number in a variable.
// 5. Display the result.
// Expected output:
// Largest Number: 100

let numbers = [10, 45, 23, 89, 56, 12, 100, 34];

let maxNum = numbers[0];

for(let number of numbers){
    if (number > maxNum) {
        maxNum = number
    }
}

console.log(`Largest Number: ${maxNum}`);


