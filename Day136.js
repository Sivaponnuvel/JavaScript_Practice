// Question 1 – Product Price with GST
// Interview concepts: map(), Array of Objects, Arithmetic Operators.
// Given product details:
// let products = [
//     { id: 1, name: "Laptop", price: 50000 },
//     { id: 2, name: "Mobile", price: 20000 },
//     { id: 3, name: "Keyboard", price: 2000 },
//     { id: 4, name: "Mouse", price: 1000 }
// ];
// Requirements:
// 1. Use map() method.
// 2. Calculate 10% GST for each product.
// 3. Create a new array containing product name, original price, GST amount and final price.
// 4. Print the new array.
// Expected output:
// [
//     { name: "Laptop", originalPrice: 50000, gst: 5000, finalPrice: 55000 },
//     { name: "Mobile", originalPrice: 20000, gst: 2000, finalPrice: 22000 },
//     { name: "Keyboard", originalPrice: 2000, gst: 200, finalPrice: 2200 },
//     { name: "Mouse", originalPrice: 1000, gst: 100, finalPrice: 1100 }
// ]

let products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Keyboard", price: 2000 },
    { id: 4, name: "Mouse", price: 1000 }
]

let result = products.map((product) => {

    let gst = product.price * 10 / 100;

    return {
        name: product.name,
        originalPrice: product.price,
        gst: gst,
        finalPrice: product.price + gst
    };
});

console.log(result);


// Question 2 – Employee Salary Increment
// Interview concepts: map(), Array of Objects, Object Transformation, Arithmetic Operators.
// Given employee details:
// let employees = [
//     { id: 101, name: "Arun", salary: 25000 },
//     { id: 102, name: "Kumar", salary: 40000 },
//     { id: 103, name: "Priya", salary: 30000 },
//     { id: 104, name: "Divya", salary: 50000 }
// ];
// Requirements:
// 1. Use map() method.
// 2. Give every employee a 10% salary increment.
// 3. Create a new array containing employee ID, name, original salary and updated salary.
// 4. Print the updated employee details.
// Expected output:
// [
//     { id: 101, name: "Arun", originalSalary: 25000, updatedSalary: 27500 },
//     { id: 102, name: "Kumar", originalSalary: 40000, updatedSalary: 44000 },
//     { id: 103, name: "Priya", originalSalary: 30000, updatedSalary: 33000 },
//     { id: 104, name: "Divya", originalSalary: 50000, updatedSalary: 55000 }
// ]

let employees = [
    { id: 101, name: "Arun", salary: 25000 },
    { id: 102, name: "Kumar", salary: 40000 },
    { id: 103, name: "Priya", salary: 30000 },
    { id: 104, name: "Divya", salary: 50000 }
];

let answer = employees.map((employee) => {

    let increment = employee.salary * 10 / 100;

    return {
        id: employee.id,
        name: employee.name,
        originalSalary: employee.salary,
        updatedSalary: increment + employee.salary
    };
})

console.log(answer);