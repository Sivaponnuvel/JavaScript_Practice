// Question 1 – Try, Catch & Finally
// Interview Topics: try, catch, finally, Error().
// Task:
// Create a function named divideNumbers(num1, num2).
// Requirements:
// 1. Use try and catch.
// 2. If num2 is 0, throw an error with the message "Cannot divide by zero".
// 3. Otherwise, calculate the division.
// 4. Display the result using console.log().
// 5. Use finally to display "Division operation completed".
// Test cases:
// divideNumbers(10, 2);
// divideNumbers(10, 0);
// Expected output:
// 5
// Division operation completed
// Cannot divide by zero
// Division operation completed

function divideNumbers(num1, num2){
    try {
        if (num2 === 0) {
            throw new Error("Cannot divide by zero");
        }

        console.log(num1 / num2);

    } catch (error) {
        console.log(error.message);
    } 
    finally {
        console.log("Division operation completed");
    }
}
divideNumbers(10, 2);
divideNumbers(10, 0);


