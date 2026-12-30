// Question 1 – JavaScript Object to JSON String
// Interview Topics: JSON.stringify(), JavaScript objects, JSON string, typeof.
// Task:
// Create a function named convertToJSON(student).
// Requirements:
// 1. Accept a student object.
// 2. Convert the object into a JSON string using JSON.stringify().
// 3. Return the JSON string.
// 4. Display the result using console.log().
// 5. Display its data type using typeof.
// Test data:
// const student = {
//     id: 1,
//     name: "Siva",
//     age: 23,
//     course: "BCA"
// };
// Expected output:
// {"id":1,"name":"Siva","age":23,"course":"BCA"}
// string

function convertToJSON(student) {
    const studentObject = JSON.stringify(student);
    
    console.log(studentObject);
    console.log(typeof(studentObject));

    return studentObject;
}

const student = {
    id: 1,
    name: "Siva",
    age: 23,
    course: "BCA"
};

convertToJSON(student);


// Question 2 – JSON String to JavaScript Object
// Interview Topics: JSON.parse(), JSON string, object property access, array of objects.
// Task:
// Create a function named convertToObject(jsonData).
// Requirements:
// 1. Accept a JSON string containing student details.
// 2. Convert it into a JavaScript object using JSON.parse().
// 3. Return the converted object.
// 4. Display the student's name and course using console.log().
// Test data:
// const jsonData = '{"id":1,"name":"Siva","age":23,"course":"BCA"}';
// Expected output:
// Siva
// BCA

function convertToObject(jsonData) {
    const studentObject = JSON.parse(jsonData);

    console.log(studentObject.name);
    console.log(studentObject.course);

    return studentObject;
}

const jsonData = '{"id":1,"name":"Siva","age":23,"course":"BCA"}';

convertToObject(jsonData);