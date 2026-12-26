// Question 1 – Calculate Total and Average Marks
// Interview Topics: forEach(), arrays, callback function, accumulator, arithmetic operators.
// Task:
// Create a function named calculateMarks(marks).
// Requirements:
// 1. Accept an array of student marks.
// 2. Use forEach() to iterate through the array.
// 3. Calculate the total marks.
// 4. Calculate the average marks.
// 5. Display the total and average.
// Test case:
// calculateMarks([80, 90, 75, 85, 70]);
// Expected output:
// Total Marks: 400
// Average Marks: 80

function calculateMarks(marks) {
    let total = 0;
    let length = 0;

    marks.forEach(mark => {
        total += mark;
        length += 1
    });
    
    console.log(`Total Marks: ${total}`);
    console.log(`Average Marks: ${total / length}`);
}

calculateMarks([80, 90, 75, 85, 70]);


// Question 2 – Filter Active Employees Using forEach()
// Interview Topics: forEach(), arrays of objects, conditional statements, object properties, push().
// Task:
// Create a function named getActiveEmployees(employees).
// Requirements:
// 1. Accept an array of employee objects.
// 2. Each employee contains id, name, and status.
// 3. Use forEach() to iterate through the employees.
// 4. Check whether the employee's status is "active".
// 5. Store only active employee names in a new array.
// 6. Display the active employee names.
// Test case:
// let employees = [
//     { id: 1, name: "Arun", status: "active" },
//     { id: 2, name: "Kumar", status: "inactive" },
//     { id: 3, name: "Ravi", status: "active" },
//     { id: 4, name: "Priya", status: "inactive" },
//     { id: 5, name: "Siva", status: "active" }
// ];
// getActiveEmployees(employees);
// Expected output:
// ["Arun", "Ravi", "Siva"]

function getActiveEmployees(employees) {
    let activeEmployees = [];

    employees.forEach(employee => {
        if (employee.status === "active") {
            activeEmployees.push(employee.name);
        }
    });

    console.log(activeEmployees);
}

let employees = [
    { id: 1, name: "Arun", status: "active" },
    { id: 2, name: "Kumar", status: "inactive" },
    { id: 3, name: "Ravi", status: "active" },
    { id: 4, name: "Priya", status: "inactive" },
    { id: 5, name: "Siva", status: "active" }
];
getActiveEmployees(employees);