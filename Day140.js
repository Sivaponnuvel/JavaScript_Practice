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


