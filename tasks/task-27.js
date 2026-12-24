//input string values
const username = prompt("Enter username");
const password = prompt("Enter password");

//check
const isLoggedln = username === "admin" && password === "12345";

let output;

if (isLoggedln === true) {
    output = "Login successful";
} else {
    output = "Invalid credentials";
}

console.log(output);
