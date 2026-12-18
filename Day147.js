// 🟢 Question 1 – Date & Time Formatting
// Interview Topics: new Date(), getDate(), getMonth(), getFullYear(), getDay(), toLocaleDateString().
// Given:
// let currentDate = new Date();
// Requirements:
// 1. Display the current date.
// 2. Display the current year.
// 3. Display the current month (Remember: January = 0).
// 4. Display the current day of the month.
// 5. Display the weekday name (Sunday, Monday, etc.).
// 6. Display the date in DD/MM/YYYY format.
// 7. Display the current time.
// Expected output (your values will depend on when you run it):
// Current Date: ...
// Year: 2026
// Month: ...
// Day: ...
// Weekday: ...
// Formatted Date: DD/MM/YYYY
// Current Time: ...

let currentDate = new Date();

console.log(`Current Date: ${currentDate.toLocaleDateString()}`);
console.log(`Year: ${currentDate.getFullYear()}`);
console.log(`Month: ${currentDate.getMonth() + 1}`);
console.log(`Day: ${currentDate.getDate()}`);
console.log(`Weekday: ${currentDate.toLocaleDateString('en-US', {weekday: 'long'})}`);
console.log(`Formatted Date: ${String(currentDate.getDate()).padStart(2, '0')}/${String(currentDate.getMonth() + 1).padStart(2, '0')}/${currentDate.getFullYear()}`);
console.log(`Current Time: ${currentDate.toLocaleTimeString()}`);


// 🟢 Question 2 – Date Manipulation & Calculation
// Interview Topics: setDate(), setMonth(), setFullYear(), getTime(), date difference.
// Given:
// let today = new Date();
// let futureDate = new Date(today);
// Requirements:
// 1. Add 7 days to futureDate.
// 2. Display the future date.
// 3. Create another date and add 3 months to it using setMonth().
// 4. Change its year to 2027 using setFullYear().
// 5. Calculate the difference between futureDate and today using getTime().
// 6. Convert the difference into days.
// Hint:
// let difference = futureDate.getTime() - today.getTime();
// let days = difference / (1000 * 60 * 60 * 24);
// Expected output:
// Future Date: ...
// Date After 3 Months: ...
// Updated Year: 2027
// Difference in Days: 7

let today = new Date();
let futureDate = new Date(today);

futureDate.setDate(futureDate.getDate() + 7);
console.log(`Future Date: ${futureDate.toLocaleDateString()}`);

let anotherDate = new Date(today);
anotherDate.setMonth(anotherDate.getMonth() + 3);
console.log(`Date After 3 Months: ${anotherDate.toLocaleDateString()}`);

anotherDate.setFullYear(2027);
console.log(`Updated Year: ${anotherDate.getFullYear()}`);

let difference = futureDate.getTime() - today.getTime();
let days = difference / (1000 * 60 * 60 * 24);
console.log(`Difference in Days: ${days}`);