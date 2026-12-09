// 🟢 Question 1 – Function with Parameters
// Interview Topics: Function Declaration, Parameters, Arguments, Return.
// Task: Create a function named calculateTotal().
// Requirements:
// 1. Accept two parameters: price and quantity.
// 2. Calculate total price.
// 3. Return the total amount.
// 4. Call the function with price = 500 and quantity = 3.
// 5. Print the returned value.
// Expected Output:
// 1500

function calculateTotal(price, quantity) {
    return price * quantity;
}

console.log(calculateTotal(500, 3));


// 🟢 Question 2 – Arrow Function
// Interview Topics: Arrow Function, Conditional Statements, Return.
// Given:
// let employees = [
//     { id: 1, name: "Arun", salary: 25000 },
//     { id: 2, name: "Bala", salary: 35000 },
//     { id: 3, name: "Kumar", salary: 45000 },
//     { id: 4, name: "Ravi", salary: 20000 }
// ];
// Task:
// 1. Create an arrow function named checkSalary.
// 2. Accept salary as a parameter.
// 3. If salary is greater than or equal to 30000, return "Eligible".
// 4. Otherwise, return "Not Eligible".
// 5. Use forEach() to display each employee's name and eligibility.
// Expected Output:
// Arun - Not Eligible
// Bala - Eligible
// Kumar - Eligible
// Ravi - Not Eligible

let employees = [
    { id: 1, name: "Arun", salary: 25000 },
    { id: 2, name: "Bala", salary: 35000 },
    { id: 3, name: "Kumar", salary: 45000 },
    { id: 4, name: "Ravi", salary: 20000 }
];

const checkSalary = (salary) => {
    return salary >= 30000 ? "Eligible" : "Not Eligible";
};

employees.forEach((employee) => {
    console.log(`${employee.name} - ${checkSalary(employee.salary)}`);
});