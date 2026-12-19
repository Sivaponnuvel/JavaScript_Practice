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


// 🟢 Question 2 – Check Whether a String Is Palindrome
// 10 Marks
// Interview Topic: Strings, loops, conditions, string methods.
// Given:
// let word = "madam";
// Requirements:
// 1. Check whether the given string is a palindrome.
// 2. A palindrome reads the same forward and backward.
// 3. Do not use built-in reverse methods.
// 4. Use a loop to reverse the string.
// 5. Compare the original string with the reversed string.
// 6. Display the result.
// Expected output:
// Original String: madam
// Reversed String: madam
// Result: Palindrome

let word = "madam";

let rev = "";

for(let i = 0; word.length > i; i++){
    rev = word[i] + rev
}

console.log(`Original String: ${word}`);
console.log(`Reversed String: ${rev}`);
if (word === rev) {
    console.log("Result: Palindrome");
}