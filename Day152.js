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


// Question 2 – Calculate Age Using Date
// Interview Topics: Date(), getFullYear(), getMonth(), getDate().
// Task:
// Create a function named calculateAge(dob).
// Requirements:
// 1. Accept a date of birth as a parameter in YYYY-MM-DD format.
// 2. Create a Date object using the given DOB.
// 3. Get the current date.
// 4. Calculate the person's age in years.
// 5. If the birthday hasn't occurred yet this year, subtract 1 from the age.
// 6. Display the final age.
// Test cases:
// calculateAge("2003-12-21");
// calculateAge("2000-08-15");
// Expected output on 21-12-2026:
// Age: 23
// Age: 26

function calculateAge(dob) {
    let birthDate = new Date(dob);
    let today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    let month = today.getMonth() - birthDate.getMonth();

    let day = today.getDate() - birthDate.getDate();

    if (month < 0 ||(month === 0 && day < 0)) {
        age--;
    }

    console.log(`Age: ${age}`);
}
calculateAge("2003-12-21");
calculateAge("2000-08-15");