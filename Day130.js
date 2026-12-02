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


