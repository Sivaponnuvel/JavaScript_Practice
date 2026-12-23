// Question 1 – Promise.all() with Async/Await
// Interview Topics: Promise.all(), async, await, setTimeout().
// Task:
// Create an async function named getAllStudents().
// Requirements:
// 1. Create three Promises: student1, student2, and student3.
// 2. Use setTimeout() to resolve them after 1, 2, and 3 seconds respectively.
// 3. Resolve with these messages:
//    - "Student 1 Loaded"
//    - "Student 2 Loaded"
//    - "Student 3 Loaded"
// 4. Use Promise.all() to handle all three Promises.
// 5. Use await to wait for the results.
// 6. Display all results using console.log().
// Expected output (after approximately 3 seconds):
// [
//   "Student 1 Loaded",
//   "Student 2 Loaded",
//   "Student 3 Loaded"
// ]

async function getAllStudents() {
    const student1 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Student 1 Loaded")
        }, 1000);
    })
    const student2 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Student 2 Loaded")
        }, 2000);
    })
    const student3 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Student 3 Loaded")
        }, 3000);
    })

    let result = await Promise.all([student1, student2, student3]);

    console.log(result);
}

getAllStudents();


