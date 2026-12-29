// Question 1 – Double the Numbers
// Interview Topics: map(), arrow function, callback function, return.
// Task:
// Create an arrow function named doubleNumbers(numbers).
// Requirements:
// 1. Accept an array of numbers.
// 2. Use the map() method.
// 3. Multiply each number by 2.
// 4. Store the result in a new array.
// 5. Return the new array.
// 6. Display the result using console.log().
// Test cases:
// console.log(doubleNumbers([2, 4, 6, 8]));
// console.log(doubleNumbers([1, 3, 5]));
// Expected output:
// [4, 8, 12, 16]
// [2, 6, 10]

const doubleNumbers = (numbers) => {
    const result = numbers.map((number) => number * 2);
    return result;
}
console.log(doubleNumbers([2, 4, 6, 8]));
console.log(doubleNumbers([1, 3, 5]));


// Question 2 – Extract Student Names
// Interview Topics: map(), arrow function, object array, property access.
// Task:
// Create an arrow function named getStudentNames(students).
// Requirements:
// 1. Accept an array of student objects.
// 2. Each object contains id, name and age.
// 3. Use the map() method.
// 4. Extract only the name property from each object.
// 5. Return a new array containing student names.
// 6. Display the result using console.log().
// Test data:
// const students = [
//     { id: 1, name: "Siva", age: 23 },
//     { id: 2, name: "Arun", age: 22 },
//     { id: 3, name: "Kumar", age: 24 }
// ];
// Expected output:
// ["Siva", "Arun", "Kumar"]

const getStudentNames = (students) => {
    const result = students.map((student) => {
        return student.name;
    });
    return result;
}

const students = [
    { id: 1, name: "Siva", age: 23 },
    { id: 2, name: "Arun", age: 22 },
    { id: 3, name: "Kumar", age: 24 }
];
console.log(getStudentNames(students));