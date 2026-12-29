// get elements
const inputElementA = document.getElementById("a")
const inputElementB = document.getElementById("b")
const outputElement = document.getElementById("output")

function getLargestNumber() {
    // convert inputs to numeric values
    const valueA = parseInt(inputElementA.value);
    const valueB = parseInt(inputElementB.value);
    //find the largest number
    let output;
    if (valueA === valueB) {
        output = "Both numbers are equal";
    } else {
        if (valueA > valueB) {
            output = valueA;
        } else {
            output = valueB;
        }
    }

    // set output value on element
    outputElement.value = output
}
