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


