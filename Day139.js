// 🟢 Question 1 – Safe Calculator Using Exception Handling
// Interview Topics: try, catch, finally, throw, Number conversion.
// Task: Create a function named divideNumbers().
// Requirements:
// 1. Accept two parameters: num1 and num2.
// 2. Convert both values into numbers using Number().
// 3. If either value is not a valid number, throw "Invalid Input".
// 4. If num2 is zero, throw "Cannot divide by zero".
// 5. Otherwise, calculate and return the division result.
// 6. Use try/catch/finally when calling the function.
// 7. Print the result or error message.
// 8. finally block should print "Calculator Execution Completed".
// Test these inputs:
// num1	num2	Expected result
// 20	5	4
// 20	0	Cannot divide by zero
// abc	5	Invalid Input

function divideNumbers(num1, num2) {
    num1 = Number(num1);
    num2 = Number(num2);

    if (isNaN(num1) || isNaN(num2)){
        throw new Error("Invalid Input");
    }
    if (num2 === 0) {
        throw new Error("Cannot divide by zero");
    }
    return num1 / num2;
}

try {
    let result = divideNumbers(20, 5);
    console.log(result);
} 
catch (error) {
    console.log(error.message);
} 
finally {
    console.log("Calculator Execution Completed");
}


// 🟢 Question 2 – Employee Age Validation
// Interview Topics: Custom Error, throw, try/catch, Conditional Statements.
// Given:
// let employees = [
//     { id: 1, name: "Arun", age: 25 },
//     { id: 2, name: "Bala", age: 16 },
//     { id: 3, name: "Kumar", age: 30 },
//     { id: 4, name: "Ravi", age: -5 }
// ];
// Task:
// 1. Create a function named validateEmployee().
// 2. Accept an employee object as a parameter.
// 3. If age is less than 0, throw "Invalid Age".
// 4. If age is less than 18, throw "Employee must be 18 or above".
// 5. Otherwise, return "Eligible".
// 6. Use forEach() to check every employee.
// 7. Use try/catch inside forEach().
// 8. Print employee name and eligibility/error message.
// Expected Output:
// Arun - Eligible
// Bala - Employee must be 18 or above
// Kumar - Eligible
// Ravi - Invalid Age

let employees = [
    { id: 1, name: "Arun", age: 25 },
    { id: 2, name: "Bala", age: 16 },
    { id: 3, name: "Kumar", age: 30 },
    { id: 4, name: "Ravi", age: -5 }
];

function validateEmployee(employee) {
    if (employee.age < 0){
        throw new Error("Invalid Age");
    }
    if (employee.age < 18){
        throw new Error("Employee must be 18 or above");
    }
    return "Eligible";
}

employees.forEach((employee) => {
    try {
        let result = validateEmployee(employee);
        console.log(`${employee.name} - ${result}`);
    } catch (error) {
        console.log(`${employee.name} - ${error.message}`);
    }
});