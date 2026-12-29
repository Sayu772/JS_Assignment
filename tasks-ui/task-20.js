// get elements
const inputElementNum = document.getElementById("number")
const outputElement = document.getElementById("output")

function getResult() {
    // convert input to numeric value
    const numValue = parseInt(inputElementNum.value);
    //Check if the number is even or odd
    const outputValue = (numValue % 2 === 0) ? "Even" : "Odd";
    // set output value on element
    outputElement.value = outputValue;
}
