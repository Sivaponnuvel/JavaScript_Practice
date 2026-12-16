// 🟢 Question 1 – String Methods
// Interview Topics: String methods, trim(), toUpperCase(), replace(), split().
// Task:
// Given this string:
// let sentence = "  javascript is a popular programming language  ";
// Requirements:
// 1. Remove unwanted spaces using trim().
// 2. Convert the first character of every word into uppercase.
// 3. Replace "popular" with "powerful".
// 4. Split the sentence into an array of words.
// 5. Check whether the sentence includes "programming".
// 6. Display the final sentence and all results.
// Expected output:
// JavaScript Is A Powerful Programming Language
// ["JavaScript", "Is", "A", "Powerful", "Programming", "Language"]
// true

let sentence = "  javascript is a popular programming language  ";

sentence = sentence.trim();
sentence = sentence.replace("popular", "powerful");

sentence = sentence.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

let array = sentence.split(" ");

let includes = sentence.includes("Programming");

console.log(sentence);
console.log(array);
console.log(includes);


// 🟢 Question 2 – Math Object Methods
// Interview Topics: Math.round(), Math.floor(), Math.ceil(), Math.max(), Math.min(), Math.random().
// Task:
// Given:
// let numbers = [12.7, 45.3, 8.9, 67.2, 23.5];
// Requirements:
// 1. Display the rounded value of 12.7.
// 2. Display the floor value of 45.3.
// 3. Display the ceiling value of 8.9.
// 4. Find the maximum number using Math.max() and spread operator.
// 5. Find the minimum number using Math.min() and spread operator.
// 6. Calculate the square root of 144.
// 7. Calculate 5 power 3 using Math.pow().
// 8. Generate a random integer between 1 and 10.
// Expected output (random value may change):
// Round: 13
// Floor: 45
// Ceil: 9
// Maximum: 67.2
// Minimum: 8.9
// Square Root: 12
// Power: 125
// Random Number: 1 to 10

let numbers = [12.7, 45.3, 8.9, 67.2, 23.5];

console.log(`Round: ${Math.round(numbers[0])}`);
console.log(`Floor: ${Math.floor(numbers[1])}`);
console.log(`Ceil: ${Math.ceil(numbers[2])}`);

console.log(`Maximum: ${Math.max(...numbers)}`);
console.log(`Minimum: ${Math.min(...numbers)}`);

console.log(`Square Root: ${Math.sqrt(144)}`);

console.log(`Power: ${Math.pow(5, 3)}`)

console.log(`Random Number: ${Math.floor(Math.random() * 10) + 1}`);