// Question 1 – Student Data Using async/await
// Concepts: Promise, async, await, resolve.
// Requirements:
// 1. Create a function getStudentData().
// 2. Return a Promise from that function.
// 3. Inside the Promise, use setTimeout() with 2 seconds delay.
// 4. Resolve the Promise with this object:
// {
//     id: 101,
//     name: "Arun",
//     course: "Full Stack Development"
// }
// 5. Create an async function called displayStudent().
// 6. Use await to get the student data.
// 7. Print student name and course.
// Expected output after 2 seconds:
// Student Name: Arun
// Course: Full Stack Development

function getStudentData() {
    return new Promise ((resolve) => {
        setTimeout (() => {
            resolve(
                {
                    id: 101,
                    name: "Arun",
                    course: "Full Stack Development"
                }
            )
        }, 2000);
    });
}

async function displayStudent() {
    let result = await getStudentData();

    console.log(`Student Name: ${result.name}`);
    console.log(`Course: ${result.course}`);
}

displayStudent();


// Question 2 – Multiple API Calls Using async/await
// Concepts: async, await, Promise, Sequential Execution.
// Create two functions:
// Function 1: getUser()
// - Return a Promise.
// - Use setTimeout() with 2 seconds delay.
// - Resolve with:
// {
//     id: 1,
//     name: "Kumar"
// }
// Function 2: getUserDetails()
// - Return a Promise.
// - Use setTimeout() with 3 seconds delay.
// - Resolve with:
// {
//     email: "kumar@gmail.com",
//     city: "Chennai"
// }
// Main function: displayUserInfo()
// 1. Create an async function.
// 2. Use await to get the result from getUser().
// 3. Print user name.
// 4. Use await to get the result from getUserDetails().
// 5. Print email and city.
// Expected output:
// User Name: Kumar
// Email: kumar@gmail.com
// City: Chennai

function getUser(){
    return new Promise ((resolve) => {
        setTimeout(() => {
            resolve(
                {
                    id: 1,
                    name: "Kumar"
                }
            )
        }, 2000);
    });
}

function getUserDetails(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(
                {
                    email: "kumar@gmail.com",
                    city: "Chennai"
                }
            )
        }, 3000);
    })
}

async function displayUserInfo() {
    let result1 = await getUser();
    console.log(`User Name: ${result1.name}`);

    let result2 = await getUserDetails();
    console.log(`Email: ${result2.email}`);
    console.log(`City: ${result2.city}`);
}

displayUserInfo();