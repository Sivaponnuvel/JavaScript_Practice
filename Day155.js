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


// Question 2 – Async Function with Multiple Await
// Interview Topics: async, await, Promise, execution flow.
// Task:
// Create an async function named getStudentDetails().
// Requirements:
// 1. Create three Promises using Promise.resolve().
// 2. First Promise returns "Student Name: Siva".
// 3. Second Promise returns "Age: 23".
// 4. Third Promise returns "Course: BCA".
// 5. Use three separate await statements to get the results.
// 6. Display all three results using console.log().
// Expected output:
// Student Name: Siva
// Age: 23
// Course: BCA

async function getStudentDetails() {
    const promise1 = Promise.resolve("Student Name: Siva");
    const promise2 = Promise.resolve("Age: 23");
    const promise3 = Promise.resolve("Course: BCA");

    let result1 = await promise1;
    let result2 = await promise2;
    let result3 = await promise3;

    console.log(result1);
    console.log(result2);
    console.log(result3);
}
getStudentDetails();