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


// 🟢 Question 2 – Fetch API with Multiple Operations
// Interview Topics: Multiple API Calls, Promise.all(), async/await, Error Handling.
// Use these two APIs:
// API 1 – Users
// https://jsonplaceholder.typicode.com/users/1
// API 2 – Posts
// https://jsonplaceholder.typicode.com/posts/1
// Task:
// 1. Create an async function named getDashboard().
// 2. Use Promise.all() to fetch both APIs concurrently.
// 3. Use await to receive both responses.
// 4. Check both responses using response.ok.
// 5. If either response is not OK, throw "Dashboard API Failed".
// 6. Convert both responses into JSON using response.json().
// 7. Display:
//    - User name
//    - User email
//    - Post title
//    - Post body
// 8. Use try/catch/finally for error handling.
// Expected Output (sample):
// User: Leanne Graham
// Email: Sincere@april.biz
// Post: sunt aut facere repellat provident occaecati
// Body: quia et suscipit suscipit recusandae...
// Dashboard Loading Completed

async function getDashboard() {
    try {
        const [userResponse, postResponse] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users/1"), fetch("https://jsonplaceholder.typicode.com/posts/1")
        ]);

        if (!userResponse.ok || !postResponse.ok) {
            throw new Error("Dashboard API Failed");
        }

        const [user, post] = await Promise.all([userResponse.json(), postResponse.json()]);

        console.log(`User: ${user.name}`);
        console.log(`Email: ${user.email}`);
        console.log(`Post: ${post.title}`);
        console.log(`Body: ${post.body}`);
    }
    catch (error) {
        console.log(error.message);
    }
    finally {
        console.log("Dashboard Loading Completed");
    }
}

getDashboard();