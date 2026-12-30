// get elements
const inputElementUsername = document.getElementById("username");
const inputElementPassword = document.getElementById("password");
const outputElement = document.getElementById("output");

function getResult() {
    //Check login credentials
    const isLoggedln = inputElementUsername.value === "admin" && inputElementPassword.value === "12345";
    // set output message
    let output;
    if (isLoggedln === true) {
        output = "Login successful";
    } else {
        output = "Invalid credentials";
    }
    // set output value on element
    outputElement.value = output;
}
