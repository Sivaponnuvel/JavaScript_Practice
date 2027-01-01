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


// Question 2 – Change CSS Style Using DOM
// Interview Topics: querySelector(), style, addEventListener(), DOM manipulation.
// Task:
// Create a simple HTML page with a paragraph and a button.
// Requirements:
// 1. Create a <p> element with ID message.
// 2. Initially display "JavaScript DOM Practice".
// 3. Create a button with ID styleBtn.
// 4. Select the paragraph using querySelector().
// 5. Select the button using querySelector().
// 6. When the button is clicked:
//    - Change the text color to blue.
//    - Change the font size to 24px.
//    - Change the background color to light yellow.

let message = document.querySelector("#message");
let styleBtn = document.querySelector("#styleBtn");

styleBtn.addEventListener("click", function(){
    message.style.color = "blue";
    message.style.fontSize = "24px";
    message.style.backgroundColor = "lightyellow";
})