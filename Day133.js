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


