// Question 1 – Async/Await with setTimeout
// Interview Topics: async, await, Promise, setTimeout().
// Task:
// Create an async function named getEmployeeDetails().
// Requirements:
// 1. Create a function named fetchEmployee().
// 2. Return a Promise using new Promise().
// 3. Use setTimeout() to resolve the Promise after 2 seconds.
// 4. Resolve it with "Employee Details Loaded".
// 5. Create an async function named getEmployeeDetails().
// 6. Use await to get the result from fetchEmployee().
// 7. Display the result using console.log().
// Expected output after 2 seconds:
// Employee Details Loaded

function fetchEmployee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Employee Details Loaded");
        }, 2000);
    })
}

async function getEmployeeDetails() {
    const result = await fetchEmployee()
    console.log(result);
}

getEmployeeDetails();


