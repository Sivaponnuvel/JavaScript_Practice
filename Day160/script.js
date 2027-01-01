// Question 1 – Change HTML Content
// Interview Topics: DOM, getElementById(), textContent, addEventListener().
// Task:
// Create a simple HTML page with a heading and a button.
// Requirements:
// 1. Create an <h2> element with ID heading.
// 2. Initially display "Hello JavaScript".
// 3. Create a button with ID changeBtn.
// 4. Select the heading using getElementById().
// 5. Select the button using getElementById().
// 6. When the button is clicked, change the heading text to "Welcome to DOM" using textContent.

let heading = document.getElementById("heading");
let changeBtn = document.getElementById("changeBtn");

changeBtn.addEventListener("click", function() {
    heading.textContent = "Welcome to DOM";
})


