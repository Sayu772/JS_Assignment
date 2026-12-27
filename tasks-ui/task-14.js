// get elements
const inputElementA = document.getElementById("a");
const inputElementB = document.getElementById("b");
const outputElement = document.getElementById("output");

function getResult() {
    // convert inputs to numeric values
    const valueA = parseInt(inputElementA.value);
    const valueB = parseInt(inputElementB.value);
    //Compare Numbers
    const valueOutput = valueA > valueB;
    // set output value on element
    outputElement.value = valueOutput;
}
