script.js
// Welcome alert (Home page)
function welcome() {
    alert("Welcome to Coffee Haven ☕");
}

// Order system
function order(item) {
    alert(item + " added to your order!");
}

// Contact form validation
function sendMessage() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if(name === "" || email === "") {
        alert("Please fill in all fields!");
    } else {
        alert("Message sent successfully!");
    }
}