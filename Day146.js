// 🟢 Question 1 – Array Methods Combination
// Interview Topics: filter(), map(), reduce(), sort().
// Given:
// let employees = [
//     { name: "Siva", salary: 25000, age: 23 },
//     { name: "Ravi", salary: 35000, age: 28 },
//     { name: "Kumar", salary: 20000, age: 22 },
//     { name: "Priya", salary: 45000, age: 26 },
//     { name: "Arun", salary: 30000, age: 24 }
// ];
// Requirements:
// 1. Use filter() to find employees whose salary is greater than 25000.
// 2. Use map() to create a new array containing only employee names.
// 3. Use reduce() to calculate the total salary of all employees.
// 4. Use sort() to sort employees based on salary in ascending order.
// 5. Display all results.
// Expected Output:
// Employees with salary > 25000:
// Ravi, Priya, Arun
// Employee Names:
// Siva, Ravi, Kumar, Priya, Arun
// Total Salary:
// 155000
// Employees Sorted by Salary:
// Kumar - 20000
// Siva - 25000
// Arun - 30000
// Ravi - 35000
// Priya - 45000

let employees = [
    { name: "Siva", salary: 25000, age: 23 },
    { name: "Ravi", salary: 35000, age: 28 },
    { name: "Kumar", salary: 20000, age: 22 },
    { name: "Priya", salary: 45000, age: 26 },
    { name: "Arun", salary: 30000, age: 24 }
];

const filteredEmployees = employees.filter(employee => employee.salary > 25000);
console.log("Employees with salary > 25000:");
filteredEmployees.forEach(employee => console.log(employee.name));

const employeeNames = employees.map(employee => employee.name);
console.log("Employee Names:");
console.log(employeeNames.join(", "));

const totalSalary = employees.reduce((total, employee) => total + employee.salary, 0);
console.log("Total Salary:");
console.log(totalSalary);

const sortedEmployees = [...employees].sort((a,b) => a.salary - b.salary);
console.log("Employees Sorted by Salary:");
sortedEmployees.forEach(employee => {
    console.log(`${employee.name} - ${employee.salary}`);
});


