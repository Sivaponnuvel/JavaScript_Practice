// Question 1 – Filter Eligible Employees
// Interview concepts: filter(), Array of Objects, Comparison Operators.
// Given employee details:
// let employees = [
//     { id: 101, name: "Arun", salary: 25000 },
//     { id: 102, name: "Kumar", salary: 40000 },
//     { id: 103, name: "Priya", salary: 18000 },
//     { id: 104, name: "Divya", salary: 50000 },
//     { id: 105, name: "Ravi", salary: 30000 }
// ];
// Requirements:
// 1. Use filter() method.
// 2. Filter employees whose salary is greater than or equal to 30000.
// 3. Store the filtered employees in a new array.
// 4. Print the filtered employee details.
// Expected output:
// [
//   { id: 102, name: 'Kumar', salary: 40000 },
//   { id: 104, name: 'Divya', salary: 50000 },
//   { id: 105, name: 'Ravi', salary: 30000 }
// ]

let employees = [
    { id: 101, name: "Arun", salary: 25000 },
    { id: 102, name: "Kumar", salary: 40000 },
    { id: 103, name: "Priya", salary: 18000 },
    { id: 104, name: "Divya", salary: 50000 },
    { id: 105, name: "Ravi", salary: 30000 }
];

let result = employees.filter((employee) => {
    return employee.salary >= 30000;
})

console.log(result);


