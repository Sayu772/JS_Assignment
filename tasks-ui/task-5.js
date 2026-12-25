// get elements
const inputElementA = document.getElementById("a");
const inputElementB = document.getElementById("b");
const inputElementC = document.getElementById("c");
const outputElement = document.getElementById("output");

function getAverage() {
    // convert inputs to numeric values
    const valueA = parseInt(inputElementA.value);
    const valueB = parseInt(inputElementB.value);
    const valueC = parseInt(inputElementC.value);

    //Average
    const valueOutput = (valueA + valueB + valueC) / 3;
    // set output value on element
    outputElement.value = valueOutput
}
