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


