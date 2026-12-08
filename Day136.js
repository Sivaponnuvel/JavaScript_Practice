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


