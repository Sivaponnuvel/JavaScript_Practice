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


