// get elements
const inputElementNum = document.getElementById("num");
const outputElement = document.getElementById("output");

function getResult() {
    // convert input to numeric value
    const numValue = parseInt(inputElementNum.value);

    // check number range validity
    const isInvalid = !(numValue >= 10 && numValue <= 50);

    // set output message
    let output;
    if (isInvalid) {
        output = "Invalid number";
    } else {
        output = "Valid number";
    }

    // set output value on elements
    outputElement.value = output
}
