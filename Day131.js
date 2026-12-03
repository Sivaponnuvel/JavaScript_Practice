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


// Question 2 – setTimeout() with Function
// Concepts: Function, setTimeout(), Callback
// Requirements:
// 1. Create a function called displayMessage().
// 2. Inside the function, print "JavaScript Practice Started".
// 3. Call the function using setTimeout().
// 4. Execute it after 5 seconds.
// 5. Print "Please wait..." immediately before the delayed message.
// Expected output:
// Please wait...
// JavaScript Practice Started

const displayMessage = () => {    
    console.log("JavaScript Practice Started");
};

console.log("Please wait...");
setTimeout(displayMessage, 5000);