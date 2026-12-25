// get elements
const inputElementNum = document.getElementById("num")
const outputElement = document.getElementById("output")

function getSquare() {
    // convert input to numeric value
    const number = parseInt(inputElementNum.value);
    //square
    const valueOutput = number ** 2;
    // set output value on element
    outputElement.value = valueOutput
}
