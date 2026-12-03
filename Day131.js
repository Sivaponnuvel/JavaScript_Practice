// Question 1 – Basic setTimeout()
// Concepts: setTimeout(), Arrow Function, Delay
// Requirements:
// 1. Print "Welcome" immediately.
// 2. Using setTimeout(), print "Hello Student" after 3 seconds.
// 3. Print "Thank You" immediately.
// Expected output:
// Welcome
// Thank You
// Hello Student

console.log("Welcome");

setTimeout(() => {
    console.log("Hello Student");
}, 3000);

console.log("Thank You");


