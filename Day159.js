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


// Question 2 – Async/Await with Try & Catch
// Interview Topics: async, await, Promise, throw, try, catch.
// Task:
// Create an async function named getProductDetails(productId).
// Requirements:
// 1. Create a Promise using new Promise().
// 2. If productId is greater than 0, resolve with "Product Details Loaded".
// 3. Otherwise, reject with "Invalid Product ID".
// 4. Use await to get the Promise result.
// 5. Handle errors using try...catch.
// 6. Display the result or error message using console.log().
// Test cases:
// getProductDetails(101);
// getProductDetails(0);
// Expected output:
// Product Details Loaded
// Invalid Product ID

async function getProductDetails(productId) {
    const promise = new Promise((resolve, reject) => {
        if (productId > 0) {
            resolve("Product Details Loaded");
        } else {
            reject("Invalid Product ID");
        }
    });

    try {
        const result = await promise;
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

getProductDetails(101);
getProductDetails(0);