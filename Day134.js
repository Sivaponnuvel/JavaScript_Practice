// Question 1 – Filter Eligible Employees
// Interview concepts: filter(), Array of Objects, Comparison Operators.
// Given employee details:
// let employees = [
//     { id: 101, name: "Arun", salary: 25000 },
//     { id: 102, name: "Kumar", salary: 40000 },
//     { id: 103, name: "Priya", salary: 18000 },
//     { id: 104, name: "Divya", salary: 50000 },
//     { id: 105, name: "Ravi", salary: 30000 }
// ];
// Requirements:
// 1. Use filter() method.
// 2. Filter employees whose salary is greater than or equal to 30000.
// 3. Store the filtered employees in a new array.
// 4. Print the filtered employee details.
// Expected output:
// [
//   { id: 102, name: 'Kumar', salary: 40000 },
//   { id: 104, name: 'Divya', salary: 50000 },
//   { id: 105, name: 'Ravi', salary: 30000 }
// ]

let employees = [
    { id: 101, name: "Arun", salary: 25000 },
    { id: 102, name: "Kumar", salary: 40000 },
    { id: 103, name: "Priya", salary: 18000 },
    { id: 104, name: "Divya", salary: 50000 },
    { id: 105, name: "Ravi", salary: 30000 }
];

let result = employees.filter((employee) => {
    return employee.salary >= 30000;
})

console.log(result);


// Question 2 – Filter Products by Category and Price
// Interview concepts: filter(), Multiple Conditions, Logical AND (&&).
// Given product details:
// let products = [
//     { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
//     { id: 2, name: "Mobile", category: "Electronics", price: 20000 },
//     { id: 3, name: "Shirt", category: "Fashion", price: 1500 },
//     { id: 4, name: "Headphones", category: "Electronics", price: 3000 },
//     { id: 5, name: "Shoes", category: "Fashion", price: 2500 }
// ];
// Requirements:
// 1. Use filter() method.
// 2. Filter products whose category is "Electronics".
// 3. Product price must be greater than 10000.
// 4. Both conditions must be satisfied.
// 5. Store the result in a new array.
// 6. Print the filtered products.
// Expected output:
// [
//   { id: 1, name: 'Laptop', category: 'Electronics', price: 50000 },
//   { id: 2, name: 'Mobile', category: 'Electronics', price: 20000 }
// ]

let products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
    { id: 2, name: "Mobile", category: "Electronics", price: 20000 },
    { id: 3, name: "Shirt", category: "Fashion", price: 1500 },
    { id: 4, name: "Headphones", category: "Electronics", price: 3000 },
    { id: 5, name: "Shoes", category: "Fashion", price: 2500 }
];

let answer = products.filter((product) => {
    return product.category === "Electronics" && product.price >= 10000;
})

console.log(answer);