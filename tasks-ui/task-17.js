// get elements
const inputElementUsername = document.getElementById("username");
const inputElementPassword = document.getElementById("password");
const outputElement = document.getElementById("output");

function getResult() {
    //Check login credentials
    const valueOutput = inputElementUsername.value === "admin" && inputElementPassword.value === "12345";
    // set output value on element
    outputElement.value = valueOutput;
}
