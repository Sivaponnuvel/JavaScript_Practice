// Question 1 – Employee Details
// Interview concepts: forEach(), Array of Objects, Template Literals.
// Given employee details:
// let employees = [
//     { id: 101, name: "Arun", salary: 25000 },
//     { id: 102, name: "Kumar", salary: 40000 },
//     { id: 103, name: "Priya", salary: 30000 },
//     { id: 104, name: "Divya", salary: 50000 }
// ];
// Requirements:
// 1. Use forEach() method.
// 2. Iterate through all employee objects.
// 3. Print each employee's ID.
// 4. Print each employee's name.
// 5. Print each employee's salary.
// Expected output:
// ID: 101, Name: Arun, Salary: 25000
// ID: 102, Name: Kumar, Salary: 40000
// ID: 103, Name: Priya, Salary: 30000
// ID: 104, Name: Divya, Salary: 50000

let employees = [
    { id: 101, name: "Arun", salary: 25000 },
    { id: 102, name: "Kumar", salary: 40000 },
    { id: 103, name: "Priya", salary: 30000 },
    { id: 104, name: "Divya", salary: 50000 }
];

employees.forEach((employee) => {
    console.log(`ID: ${employee.id}, Name: ${employee.name}, Salary: ${employee.salary}`);
});


