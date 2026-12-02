// Question 1 – Convert Object into JSON
// Concepts: Object, JSON.stringify(), typeof
// Create an employee object with the following properties:
// - id: 101
// - name: "Arun"
// - department: "IT"
// - salary: 25000
// Requirements:
// 1. Create an employee object.
// 2. Convert the object into a JSON string using JSON.stringify().
// 3. Print the JSON string.
// 4. Print its data type using typeof.
// Expected output:
// {"id":101,"name":"Arun","department":"IT","salary":25000}
// string

let employee = {
    id: 101,
    name: "Arun",
    department: "IT",
    salary: 25000
}

let employeeJson = JSON.stringify(employee);

console.log(employeeJson);
console.log(typeof(employeeJson));


// Question 2 – Convert JSON into Object
// Concepts: JSON.parse(), Object Access
// Given this JSON string:
// let employeeJSON = '{"id":102,"name":"Kumar","department":"HR","salary":30000}';
// Requirements:
// 1. Convert the JSON string into a JavaScript object using JSON.parse().
// 2. Print the employee name.
// 3. Print the employee department.
// 4. Print the employee salary.
// 5. Print the data type of the converted data.
// Expected output:
// Kumar
// HR
// 30000
// object

let employeeJSON = '{"id":102,"name":"Kumar","department":"HR","salary":30000}';

let employeeObject = JSON.parse(employeeJSON);

console.log(employeeObject.name);
console.log(employeeObject.department);
console.log(employeeObject.salary);
console.log(typeof(employeeObject));