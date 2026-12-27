// Question 1 – Async & Await
// Interview Topics: async, await, Promise.resolve(), setTimeout().
// Task:
// Create an async function named getMessage().
// Requirements:
// 1. Create a Promise using new Promise().
// 2. Use setTimeout() to resolve the Promise after 2 seconds.
// 3. Resolve it with the message "Welcome to JavaScript Async/Await".
// 4. Use await to wait for the Promise.
// 5. Display the result using console.log().
// Expected output (after 2 seconds):
// Welcome to JavaScript Async/Await

async function getMessage() {
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Welcome to JavaScript Async/Await");
        }, 2000);
    });

    let result = await promise;
    console.log(result);
}

getMessage();


