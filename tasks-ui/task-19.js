// get elements
const inputElementNum = document.getElementById("number")
const outputElement = document.getElementById("output")

function getResult() {
    // convert input to numeric value
    const numValue = parseInt(inputElementNum.value);
    //Check if the number is positive or negative
    const outputValue = (numValue >= 0) ? "Positive" : "Negative";
    // set output value on element
    outputElement.value = outputValue;
}
