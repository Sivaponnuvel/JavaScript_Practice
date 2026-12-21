// 🟢 Question 1 – Async Function with Await
// Interview Topics: async, await, Promise, setTimeout.
// Task:
// Create an async function named getStudent().
// Requirements:
// 1. Create a Promise inside the function.
// 2. Use setTimeout() to resolve the Promise after 2 seconds.
// 3. Resolve the Promise with the message "Student Data Loaded".
// 4. Use await to wait for the Promise.
// 5. Display the result using console.log().
// Expected output (after 2 seconds):
// Student Data Loaded

async function getStudent() {
    const promise =  new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Student Data Loaded");
        }, 2000);
    });

    let result = await promise;
    console.log(result);
}

getStudent();


// 🟢 Question 2 – Async Function with Error Handling
// Interview Topics: async, await, try, catch, throw.
// Task:
// Create an async function named checkAge(age).
// Requirements:
// 1. Accept an age as a parameter.
// 2. If age is less than 18, throw an error with the message "Not Eligible".
// 3. If age is 18 or above, return "Eligible".
// 4. Use try...catch to handle the error.
// 5. Display the appropriate message.
// Test cases:
// checkAge(20);
// // Expected: Eligible
// checkAge(15);
// // Expected: Not Eligible

async function checkAge(age) {
    try {
        if (age < 18) {
            throw new Error("Not Eligible");
        } else {
            console.log("Eligible");
            return "Eligible";
        }
    } catch (error) {
        console.log(error.message);
    }
}

checkAge(15);
checkAge(20);