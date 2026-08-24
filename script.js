// Select elements from the DOM
const actionButton = document.getElementById('action-btn');
const pageTitle = document.getElementById('title');

// Attach a click event listener to the button
actionButton.addEventListener('click', () => {
    // Dynamically change the text content and style
    pageTitle.textContent = "Hello World!";
    pageTitle.style.color = "#28a745"; // Changes text color to green
    
    // Provide user feedback
    console.log("The button was clicked successfully!");
});
