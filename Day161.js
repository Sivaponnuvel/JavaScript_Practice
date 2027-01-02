// Question 1 – Sum of Digits
// Interview Topics: while loop, modulus %, division /, Math.floor().
// Task:
// Create a function named sumOfDigits(number).
// Requirements:
// 1. Accept a positive integer.
// 2. Use a while loop.
// 3. Extract the last digit using % 10.
// 4. Add each digit to the total.
// 5. Remove the last digit using Math.floor(number / 10).
// 6. Return the sum.
// 7. Display the result using console.log().
// Test cases:
// console.log(sumOfDigits(1234));
// console.log(sumOfDigits(567));
// console.log(sumOfDigits(900));
// Expected output:
// 10
// 18
// 9

function sumOfDigits(number) {
    let sum = 0

    while (number > 0) {
        let digit = number % 10;
        sum += digit;
        number = Math.floor(number / 10);
    }
    return sum
}

console.log(sumOfDigits(1234));
console.log(sumOfDigits(567));
console.log(sumOfDigits(900));


