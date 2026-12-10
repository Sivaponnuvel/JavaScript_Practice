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


