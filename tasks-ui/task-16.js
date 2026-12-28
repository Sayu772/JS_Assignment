// get elements
const inputElementNum = document.getElementById("number")
const outputElement = document.getElementById("output")

function getResult() {
    // convert input to numeric value
    const numValue = parseInt(inputElementNum.value);
    //Check Number Range
    const outputValue = numValue > 10 && numValue < 100;
    // set output value on element
    outputElement.value = outputValue;
}
