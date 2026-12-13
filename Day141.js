// 🟢 Question 1 – Promise Chaining
// Interview Topics: Promise, resolve, reject, then(), catch(), finally(), Chaining.
// Task: Create a function named checkPayment().
// Requirements:
// 1. Create a Promise inside the function.
// 2. Use setTimeout() with a 2-second delay.
// 3. If payment amount is greater than or equal to 1000, resolve with "Payment Successful".
// 4. Otherwise, reject with "Payment Failed - Insufficient Amount".
// 5. Call the function with amount 1500.
// 6. Use .then() to display the success message.
// 7. Use .catch() to display the error message.
// 8. Use .finally() to display "Payment Process Completed".
// Expected Output (after 2 seconds):
// Payment Successful
// Payment Process Completed

function checkPayment(amount) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (amount >= 1000) {
                resolve("Payment Successful")
            } else {
                reject("Payment Failed - Insufficient Amount")
            }
        }, 2000);
    })
}

checkPayment(1500)
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Payment Process Completed");
    });


// 🟢 Question 2 – Promise.all()
// Interview Topics: Promise.all(), Multiple Promises, Asynchronous Execution.
// Given:
// function getUser() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("User Data Loaded");
//         }, 2000);
//     });
// }
// function getProducts() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Product Data Loaded");
//         }, 3000);
//     });
// }
// function getOrders() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Order Data Loaded");
//         }, 1000);
//     });
// }
// Task:
// 1. Create an array named allData.
// 2. Store the three function calls inside the array.
// 3. Use Promise.all() to execute all three Promises.
// 4. Use .then() to receive all results.
// 5. Display each result using forEach().
// 6. Use .catch() to handle errors.
// 7. Use .finally() to display "All Data Loading Completed".
// Expected Output (approximately after 3 seconds):
// User Data Loaded
// Product Data Loaded
// Order Data Loaded
// All Data Loading Completed

function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("User Data Loaded");
        }, 2000);
    });
}

function getProducts() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Product Data Loaded");
        }, 3000);
    });
}

function getOrders() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Order Data Loaded");
        }, 1000);
    });
}

const allData = [getUser(), getProducts(), getOrders()];

Promise.all(allData)
    .then((result) => {
        result.forEach((answer) => {
            console.log(answer);
        })
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("All Data Loading Completed");
    });