// 🟢 Question 1 – Async/Await with Promise.allSettled()
// Interview Topics: async, await, Promise.allSettled(), try/catch, forEach.
// Given:
// function getUser() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("User Data Loaded");
//         }, 2000);
//     });
// }
// function getProduct() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             reject("Product Loading Failed");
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
// 1. Create an async function named loadAllData().
// 2. Use Promise.allSettled() to execute all three functions.
// 3. Use await to receive all results.
// 4. Use forEach() to iterate through the results.
// 5. If status is "fulfilled", display the result.
// 6. If status is "rejected", display the error.
// 7. Use finally to display "All Operations Completed".
// Expected Output (approximately after 3 seconds):
// User Data Loaded
// Product Loading Failed
// Order Data Loaded
// All Operations Completed

function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("User Data Loaded");
        }, 2000);
    });
}
function getProduct() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Product Loading Failed");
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

async function loadAllData() {
    try {
        const result = await Promise.allSettled([getUser(), getProduct(), getOrders()]);

        result.forEach((answer) => {
            
            if (answer.status === "fulfilled") {
                console.log(answer.value);
            } else {
                console.log(answer.reason);
            }
        })
    } 
    catch (error) {
        console.log(error.message);
    }
    finally{
        console.log("All Operations Completed");
    }
}

loadAllData();


// 🟢 Question 2 – Async/Await with Promise.any()
// Interview Topics: async, await, Promise.any(), catch, Error Handling.
// Given:
// function serverOne() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             reject("Server One Failed");
//         }, 1000);
//     });
// }
// function serverTwo() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Server Two Connected");
//         }, 3000);
//     });
// }
// function serverThree() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Server Three Connected");
//         }, 2000);
//     });
// }
// Task:
// 1. Create an async function named connectServer().
// 2. Use Promise.any() with all three server functions.
// 3. Use await to receive the first successful result.
// 4. Display the result using console.log().
// 5. Use try/catch for error handling.
// 6. If all servers fail, display "All Servers Failed".
// Expected Output (approximately after 2 seconds):
// Server Three Connected

function serverOne() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Server One Failed");
        }, 1000);
    });
}
function serverTwo() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Server Two Connected");
        }, 3000);
    });
}
function serverThree() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Server Three Connected");
        }, 2000);
    });
}

async function connectServer() {
    try {
        const result = await Promise.any([serverOne(), serverTwo(), serverThree()]);

        console.log(result);
    } 
    catch (error) {
        console.log("All Servers Failed");
    }
}

connectServer();