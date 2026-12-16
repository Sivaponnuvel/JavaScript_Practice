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


