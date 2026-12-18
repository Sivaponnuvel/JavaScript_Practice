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


