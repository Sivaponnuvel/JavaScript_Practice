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


// Question 2 – Promise.race() with Async/Await
// Interview Topics: Promise.race(), async, await, setTimeout().
// Task:
// Create an async function named getFastestResponse().
// Requirements:
// 1. Create three Promises.
// 2. Resolve them after 3 seconds, 1 second, and 2 seconds.
// 3. Use these messages:
//    - "Server 1 Response"
//    - "Server 2 Response"
//    - "Server 3 Response"
// 4. Use Promise.race() to find the first settled Promise.
// 5. Use await to get the result.
// 6. Display the result.
// Expected output:
// Server 2 Response

async function getFastestResponse() {
    let promise1 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Server 1 Response");
        }, 3000);
    });
    let promise2 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Server 2 Response");
        }, 1000);
    });
    let promise3 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Server 3 Response");
        }, 2000);
    });

    let result = await Promise.race([promise1, promise2, promise3]);
    
    console.log(result);
}

getFastestResponse();