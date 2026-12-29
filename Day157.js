// Question 1 – Double the Numbers
// Interview Topics: map(), arrow function, callback function, return.
// Task:
// Create an arrow function named doubleNumbers(numbers).
// Requirements:
// 1. Accept an array of numbers.
// 2. Use the map() method.
// 3. Multiply each number by 2.
// 4. Store the result in a new array.
// 5. Return the new array.
// 6. Display the result using console.log().
// Test cases:
// console.log(doubleNumbers([2, 4, 6, 8]));
// console.log(doubleNumbers([1, 3, 5]));
// Expected output:
// [4, 8, 12, 16]
// [2, 6, 10]

const doubleNumbers = (numbers) => {
    const result = numbers.map((number) => number * 2);
    return result;
}
console.log(doubleNumbers([2, 4, 6, 8]));
console.log(doubleNumbers([1, 3, 5]));


