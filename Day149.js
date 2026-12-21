// 🟢 Question 1 – Reverse a Number Using While Loop
// Given:
// let number = 12345;
// Requirements:
// 1. Use a while loop.
// 2. Reverse the given number.
// 3. Do not convert the number into a string.
// 4. Use % 10 to get the last digit.
// 5. Use Math.floor() to remove the last digit.
// 6. Display the reversed number.
// Expected output:
// Original Number: 12345
// Reversed Number: 54321

let number = 12345;
let original = number;
let rev = 0

while (number > 0) {
    let digit = number % 10
    rev = rev * 10 + digit
    number = Math.floor(number / 10);
}

console.log(`Original Number: ${original}`);
console.log(`Reversed Number: ${rev}`);


