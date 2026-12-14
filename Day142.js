// 🟢 Question 1 – Async Function with Multiple API Calls
// Interview Topics: async, await, Promise.all(), Array methods.
// Given:
// function getUser() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({ id: 1, name: "Arun" });
//         }, 2000);
//     });
// }
// function getProduct() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({ id: 101, name: "Laptop", price: 50000 });
//         }, 3000);
//     });
// }
// function getOrders() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({ orderId: 501, status: "Delivered" });
//         }, 1000);
//     });
// }
// Task:
// 1. Create an async function named loadDashboard().
// 2. Use Promise.all() to call all three functions.
// 3. Use await to receive all results.
// 4. Display User details.
// 5. Display Product details.
// 6. Display Order details.
// 7. Use try/catch for error handling.
// 8. Print "Dashboard Loading Completed" inside finally.
// Expected Output (approximately after 3 seconds):
// User: Arun
// Product: Laptop
// Price: 50000
// Order Status: Delivered
// Dashboard Loading Completed

function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 1, name: "Arun" });
        }, 2000);
    });
}

function getProduct() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 101, name: "Laptop", price: 50000 });
        }, 3000);
    });
}

function getOrders() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ orderId: 501, status: "Delivered" });
        }, 1000);
    });
}

async function loadDashboard() {
    try {
        let [user, product, order] = await Promise.all([getUser(), getProduct(), getOrders()]);

        console.log(`User: ${user.name}`);
        console.log(`Product: ${product.name}`);
        console.log(`Price: ${product.price}`);
        console.log(`Order Status: ${order.status}`);

    } catch (error) {
        console.log(error.message);
    } finally {
        console.log("Dashboard Loading Completed");
    }
}

loadDashboard();


