// Question 1 – Student Grade Calculator
// Interview concepts: if, else if, else, Comparison Operators, Logical Thinking.
// Create a variable:
// let mark = 85;
// Requirements:
// 1. If mark is greater than or equal to 90, print "Grade A".
// 2. If mark is greater than or equal to 75, print "Grade B".
// 3. If mark is greater than or equal to 50, print "Grade C".
// 4. If mark is greater than or equal to 35, print "Grade D".
// 5. Otherwise, print "Fail".
// Expected output:
// Grade B

let mark = 85;

if (mark >= 90) {
    console.log("Grade A");
} 
else if (mark >= 75){
    console.log("Grade B");
}
else if (mark >= 50){
    console.log("Grade C");
}
else if (mark >= 35){
    console.log("Grade D");
}
else{
    console.log("Fail");
}


// Question 2 – Electricity Bill Calculator
// Interview concepts: Conditional Statements, Arithmetic Operators, Comparison Operators.
// Create a variable:
// let units = 250;
// Calculate the electricity bill based on these conditions:
// Units consumed	Rate per unit
// 0–100	₹2
// 101–200	₹3
// Above 200	₹5
// Requirements:
// 1. If units are 100 or below, calculate units * 2.
// 2. If units are above 100 and up to 200, calculate units * 3.
// 3. If units are above 200, calculate units * 5.
// 4. Print the final electricity bill.
// Expected output:
// Electricity Bill: 1250

let units = 250;

if (units <= 100){
    console.log(`Electricity Bill: ${units * 2}`);
}
else if (units <= 200){
    console.log(`Electricity Bill: ${units * 3}`);
}
else {
    console.log(`Electricity Bill: ${units * 5}`);
}