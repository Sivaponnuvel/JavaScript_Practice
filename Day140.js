// 🟢 Question 1 – Object Manipulation
// Interview Topics: Object Creation, Add, Update, Delete, Object.keys(), Object.values().
// Create the following object:
// let student = {
//     id: 101,
//     name: "Arun",
//     age: 22,
//     department: "Computer Science"
// };
// Requirements:
// 1. Display student name and age using dot notation.
// 2. Add a new property city with value "Chennai".
// 3. Update age from 22 to 23.
// 4. Delete the department property.
// 5. Display all keys using Object.keys().
// 6. Display all values using Object.values().
// 7. Print the final student object.

let student ={
    id: 101,
    name: "Arun",
    age: 22,
    department: "Computer Science"
}

console.log(student.name);
console.log(student.age);

student.city = "Chennai";

student.age = 23;
delete student.department

console.log(Object.keys(student));
console.log(Object.values(student));
console.log(student);


// 🟢 Question 2 – Array of Objects
// Interview Topics: Array of Objects, forEach(), filter(), Object Destructuring.
// Given:
// let employees = [
//     { id: 1, name: "Arun", salary: 25000, department: "IT" },
//     { id: 2, name: "Bala", salary: 35000, department: "HR" },
//     { id: 3, name: "Kumar", salary: 45000, department: "IT" },
//     { id: 4, name: "Ravi", salary: 20000, department: "HR" }
// ];
// Requirements:
// 1. Use forEach() to display all employee names.
// 2. Use filter() to get employees whose department is "IT".
// 3. Display IT department employees' names.
// 4. Use filter() to get employees whose salary is greater than or equal to 30000.
// 5. Use object destructuring to extract name and salary from each filtered employee.
// 6. Display their names and salaries.
// Expected Output:
// All Employees:
// Arun
// Bala
// Kumar
// Ravi
// IT Department:
// Arun
// Kumar
// Salary >= 30000:
// Bala - 35000
// Kumar - 45000

let employees = [
    { id: 1, name: "Arun", salary: 25000, department: "IT" },
    { id: 2, name: "Bala", salary: 35000, department: "HR" },
    { id: 3, name: "Kumar", salary: 45000, department: "IT" },
    { id: 4, name: "Ravi", salary: 20000, department: "HR" }
];

console.log("All Employees:");
employees.forEach((employee) => {
    console.log(employee.name);
});

console.log("IT Department:");
let itEmployees = employees.filter(employee => employee.department === "IT");
itEmployees.forEach((employee) => {
    console.log(employee.name);
})

console.log("Salary >= 30000:");
let salaryEmployees = employees.filter(employee => employee.salary >= 30000);
salaryEmployees.forEach((employee) => {
    const {name, salary} = employee;
    console.log(`${name} - ${salary}`);
});