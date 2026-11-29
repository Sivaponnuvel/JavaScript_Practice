// Question 1 – Calculate Total Salary Using reduce()
// Concept: reduce(), Objects, Accumulator, Arithmetic Operations.
// You are given an array of employees. Each employee has an ID, name, and salary.
// Your task is to calculate the total salary of all employees using reduce().
// Input:
// let employees = [
//     { id: 101, name: "Arun", salary: 25000 },
//     { id: 102, name: "Kumar", salary: 30000 },
//     { id: 103, name: "Ravi", salary: 35000 },
//     { id: 104, name: "Suresh", salary: 40000 }
// ];
// Expected Output:
// Total Salary: 130000
// Requirements:
// 1. Create an array named employees.
// 2. Use the reduce() method.
// 3. Use an accumulator to store the total salary.
// 4. Add each employee's salary to the accumulator.
// 5. Use 0 as the initial accumulator value.
// 6. Store the result in totalSalary.
// 7. Print totalSalary using console.log().

let employees = [
    { id: 101, name: "Arun", salary: 25000 },
    { id: 102, name: "Kumar", salary: 30000 },
    { id: 103, name: "Ravi", salary: 35000 },
    { id: 104, name: "Suresh", salary: 40000 }
];

const totalSalary = employees.reduce((acc, employee) => {
    return acc + employee.salary;
}, 0)

console.log(`Total Salary: ${totalSalary}`);


// Question 2 – Find Employee Details Using find()
// Concept: find(), Objects, Conditional Operators.
// You are given an array of employees. Each employee has an ID, name, and salary.
// Your task is to find the employee whose ID is 103.
// Input:
// let employees = [
//     { id: 101, name: "Arun", salary: 25000 },
//     { id: 102, name: "Kumar", salary: 30000 },
//     { id: 103, name: "Ravi", salary: 35000 },
//     { id: 104, name: "Suresh", salary: 40000 }
// ];
// Expected Output:
// {
//     id: 103,
//     name: "Ravi",
//     salary: 35000
// }
// Requirements:
// 1. Create an array named employees.
// 2. Use the find() method.
// 3. Check each employee's ID.
// 4. Find the employee whose ID is equal to 103.
// 5. Store the result in foundEmployee.
// 6. Print foundEmployee using console.log().

let employees1 = [
    { id: 101, name: "Arun", salary: 25000 },
    { id: 102, name: "Kumar", salary: 30000 },
    { id: 103, name: "Ravi", salary: 35000 },
    { id: 104, name: "Suresh", salary: 40000 }
];

const foundEmployee = employees1.find((employee) => {
        return employee.id === 103
})

console.log(foundEmployee);