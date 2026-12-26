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


