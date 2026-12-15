// 🟢 Question 1 – Fetch API with Async/Await
// Interview Topics: fetch(), async, await, response.json(), try/catch.
// API URL: https://jsonplaceholder.typicode.com/users
// Task:
// 1. Create an async function named getUsers().
// 2. Use fetch() to call the API.
// 3. Use await to receive the response.
// 4. Check response.ok.
// 5. If response is not OK, throw "Failed to Fetch Users".
// 6. Convert response into JSON using response.json().
// 7. Use forEach() to display each user's name and email.
// 8. Use try/catch to handle errors.
// 9. Print "User Data Fetch Completed" inside finally.
// Expected Output (sample):
// Leanne Graham - Sincere@april.biz
// Ervin Howell - Shanna@melissa.tv
// Clementine Bauch - Nathan@yesenia.net
// ...
// User Data Fetch Completed

async function getUsers() {
    try {
        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to Fetch Users");
        }
        
        const data = await response.json();

        data.forEach(user => {
            console.log(`${user.name} - ${user.email}`);
        });
    } 
    catch (error) {
        console.log(error.message);
    }
    finally{
        console.log("User Data Fetch Completed")
    }
}

getUsers();


