// Question 1 – Check Whether a Number is Palindrome
// Concept: while loop, modulus (%), division (/), if...else.
// A palindrome number is a number that remains the same when reversed.
// Examples:
// - 121 → Palindrome
// - madam is a word palindrome, not a number
// - 123 → Not a palindrome
// - 1331 → Palindrome
// Input:
// let number = 121;
// Expected Output:
// 121 is a Palindrome
// Requirements:
// 1. Create a variable named number.
// 2. Store the original number in another variable.
// 3. Use a while loop to reverse the number.
// 4. Use % 10 to get the last digit.
// 5. Use Math.floor() to remove the last digit.
// 6. Compare the reversed number with the original number.
// 7. Print whether the number is Palindrome or Not Palindrome.

let number = 121;
let original = number

let rev = 0;

while (number > 0) {
    let digit = number % 10
    rev = rev * 10 + digit
    number = Math.floor(number / 10);
}

if (original === rev) {
    console.log(`${original} is a Palindrome`);
} else {
    console.log(`${original} is not a Palindrome`)
}


// Question 2 – Find the Largest Number in an Array
// Concept: Arrays, for loop, if condition, Comparison Operators.
// You are given an array of numbers. Find the largest number without using Math.max().
// Input:
// let numbers = [10, 45, 23, 89, 12, 67];
// Expected Output:
// Largest Number: 89
// Requirements:
// 1. Create an array named numbers.
// 2. Declare a variable named largest.
// 3. Initially assign the first array element to largest.
// 4. Use a for loop to iterate through the array.
// 5. Compare each element with largest.
// 6. If the current element is greater, update largest.
// 7. Print the largest number.

let numbers = [10, 45, 23, 89, 12, 67];

let largest = numbers[0];

for(let number of numbers){
    if (largest < number) {
        largest = number;
    }
}

console.log(`Largest Number: ${largest}`);