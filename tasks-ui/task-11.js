// get elements
const inputElementBase = document.getElementById("base");
const inputElementExponent = document.getElementById("exponent");
const outputElement = document.getElementById("output");

function getPower() {
    // convert inputs to numeric values
    const valueA = parseInt(inputElementBase.value);
    const valueB = parseInt(inputElementExponent.value);
    //Calculate power
    const valueOutput = valueA ** valueB;
    // set output value on element
    outputElement.value = valueOutput;
}
