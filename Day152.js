// Question 1 – Date Formatting
// Interview Topics: Date(), getDate(), getMonth(), getFullYear(), padStart().
// Task:
// Create a function named formatDate().
// Requirements:
// 1. Create a Date object.
// 2. Extract day, month, and year separately.
// 3. Convert the month into the correct 1–12 format.
// 4. Use padStart() to ensure day and month always have two digits.
// 5. Display the date in DD-MM-YYYY format.
// 6. Also display the weekday (Monday, Tuesday, etc.).
// Expected format:
// Date: 21-12-2026
// Day: Monday
// Note: Your actual output will depend on the date when you run your code.

function formatDate(){
    let today = new Date();

    let date = String(today.getDate()).padStart(2, "0");
    let month = String(today.getMonth()+1).padStart(2, "0");
    let year = today.getFullYear();
    console.log(`Date: ${date}-${month}-${year}`);

    let day = today.toLocaleDateString("en-US", {weekday: "long"});
    console.log(`Day: ${day}`)
}
formatDate();


