// 🟢 Question 1 – Promise with async/await
// Interview Topics: Promise, setTimeout, async, await, return.
// Task: Create a function named getProduct().
// Requirements:
// 1. Create a Promise inside getProduct().
// 2. Use setTimeout() to resolve the Promise after 2 seconds.
// 3. Return the message "Product Data Loaded".
// 4. Create another async function named displayProduct().
// 5. Use await to call getProduct().
// 6. Print the received result.
// Expected Output (after 2 seconds):
// Product Data Loaded

function getProduct() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Product Data Loaded");
        }, 2000);
    });
}

async function displayProduct() {
    let result = await getProduct();

    console.log(result);
}

displayProduct();


// 🟢 Question 2 – Multiple Async Operations with Error Handling
// Interview Topics: async/await, Promise, try/catch, Sequential Execution.
// Given:
// let users = [
//     { id: 1, name: "Arun" },
//     { id: 2, name: "Bala" },
//     { id: 3, name: "Kumar" }
// ];
// Task:
// 1. Create an async function named getUser().
// 2. Return a Promise that resolves the users array after 2 seconds.
// 3. Create another async function named displayUsers().
// 4. Use try/catch for error handling.
// 5. Inside try, use await to call getUser().
// 6. Display each user's id and name using forEach().
// 7. Inside catch, print the error message.
// Expected Output (after 2 seconds):
// 1 - Arun
// 2 - Bala
// 3 - Kumar

let users = [
    { id: 1, name: "Arun" },
    { id: 2, name: "Bala" },
    { id: 3, name: "Kumar" }
];

function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(users);
        }, 2000);
    })
}

async function displayUsers() {
    try {
        let result = await getUser();
    
        result.forEach(user => {
            console.log(`${user.id} - ${user.name}`);
        });
    } catch (error) {
        console.log(error.message);
    }
}

displayUsers();