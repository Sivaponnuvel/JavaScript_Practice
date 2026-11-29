// Question 1 – Validate User Age Using try...catch
// Concept: try, catch, throw, Error Handling, Conditional Statements.
// You are given a user's age. Validate whether the user is eligible to register.
// Input:
// let user = {
//     name: "Arun",
//     age: 15
// };
// Conditions:
// - Age greater than or equal to 18 → Registration successful.
// - Age less than 18 → Throw an error: "Age must be 18 or above".
// Expected Output (Eligible):
// Registration successful!
// Welcome Arun
// Expected Output (Not Eligible):
// Error: Age must be 18 or above
// Requirements:
// 1. Create an object named user.
// 2. Use a try block.
// 3. Check whether the user's age is greater than or equal to 18.
// 4. If age is less than 18, use throw new Error().
// 5. If eligible, print the registration success message.
// 6. Use catch to handle the error.
// 7. Print the error message using console.log().

let user = {
    name: "Arun",
    age: 15
}

try {
    if(user.age < 18){
        throw new Error("Age must be 18 or above");
    }
    else{
        console.log("Registration successful!");
        console.log(`Welcome ${user.name}`);
    }
} catch (error) {
    console.log(`Error: ${error.message}`);
}


// Question 2 – Handle Division Errors Using try...catch...finally
// Concept: try, catch, finally, throw, Arithmetic Operations.
// You are given two numbers. Perform division and handle errors.
// Input:
// let num1 = 100;
// let num2 = 0;
// Conditions:
// - If divisor is not zero → Perform division.
// - If divisor is zero → Throw an error: "Cannot divide by zero".
// Expected Output (Valid Division):
// Division Result: 10
// Division operation completed
// Expected Output (Invalid Division):
// Error: Cannot divide by zero
// Division operation completed
// Requirements:
// 1. Create two variables named num1 and num2.
// 2. Use a try block.
// 3. Check whether num2 is equal to zero.
// 4. If zero, use throw new Error().
// 5. Otherwise, calculate num1 / num2.
// 6. Print the division result.
// 7. Use catch to handle the error.
// 8. Use finally to print "Division operation completed".

let num1 = 100;
let num2 = 0;

try {
    if (num2 ===0){
        throw new Error("Cannot divide by zero")
    } else{
        console.log(`Division Result: ${num1 / num2}`);
    }
} catch (error) {
    console.log(`Error: ${error.message}`);
}
finally{
    console.log("Division operation completed");
}