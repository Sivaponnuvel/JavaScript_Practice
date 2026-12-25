// Question 1 – Find Prime Numbers in an Array
// Interview Topics: for loop, if condition, % operator, nested loops.
// Task:
// Create a function named findPrimeNumbers(numbers).
// Requirements:
// 1. Accept an array of numbers.
// 2. Iterate through the array using a for loop.
// 3. Check whether each number is a prime number.
// 4. A prime number is greater than 1 and divisible only by 1 and itself.
// 5. Store all prime numbers in a new array.
// 6. Display the prime numbers.
// Test case:
// findPrimeNumbers([2, 4, 5, 8, 11, 15, 17, 20]);
// Expected output:
// [2, 5, 11, 17]

function findPrimeNumbers(numbers) {
    let primeNumbers = []

    for(let number of numbers){
        if (number <= 1) {
            continue;
        }
        
        let isPrime = true;

        for (let i = 2; i < number; i++) {
            if (number % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            primeNumbers.push(number);
        }
    }
    console.log(primeNumbers);
}
findPrimeNumbers([2, 4, 5, 8, 11, 15, 17, 20]);


