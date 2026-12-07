// Question 1 – Employee Details
// Interview concepts: forEach(), Array of Objects, Template Literals.
// Given employee details:
// let employees = [
//     { id: 101, name: "Arun", salary: 25000 },
//     { id: 102, name: "Kumar", salary: 40000 },
//     { id: 103, name: "Priya", salary: 30000 },
//     { id: 104, name: "Divya", salary: 50000 }
// ];
// Requirements:
// 1. Use forEach() method.
// 2. Iterate through all employee objects.
// 3. Print each employee's ID.
// 4. Print each employee's name.
// 5. Print each employee's salary.
// Expected output:
// ID: 101, Name: Arun, Salary: 25000
// ID: 102, Name: Kumar, Salary: 40000
// ID: 103, Name: Priya, Salary: 30000
// ID: 104, Name: Divya, Salary: 50000

let employees = [
    { id: 101, name: "Arun", salary: 25000 },
    { id: 102, name: "Kumar", salary: 40000 },
    { id: 103, name: "Priya", salary: 30000 },
    { id: 104, name: "Divya", salary: 50000 }
];

employees.forEach((employee) => {
    console.log(`ID: ${employee.id}, Name: ${employee.name}, Salary: ${employee.salary}`);
});


// Question 2 – Calculate Total Shopping Price
// Interview concepts: forEach(), Array, Accumulator Variable, Arithmetic Operators.
// Given shopping cart:
// let cart = [
//     { product: "Laptop", price: 50000 },
//     { product: "Mobile", price: 20000 },
//     { product: "Headphones", price: 3000 },
//     { product: "Keyboard", price: 2000 }
// ];
// Requirements:
// 1. Create a variable total = 0.
// 2. Use forEach() to iterate through the cart.
// 3. Add each product's price to total.
// 4. Print each product name and price.
// 5. Finally, print the total shopping price.
// Expected output:
// Laptop: 50000
// Mobile: 20000
// Headphones: 3000
// Keyboard: 2000
// Total Shopping Price: 75000

let cart = [
    { product: "Laptop", price: 50000 },
    { product: "Mobile", price: 20000 },
    { product: "Headphones", price: 3000 },
    { product: "Keyboard", price: 2000 }
];

let total = 0;

cart.forEach((cart) => {
    total += cart.price;
    console.log(`${cart.product}: ${cart.price}`);
});

console.log(`Total Shopping Price: ${total}`);