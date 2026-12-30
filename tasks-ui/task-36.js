// get elements
const inputElementA = document.getElementById("inputA");
const inputElementB = document.getElementById("inputB");
const operationElement = document.getElementById("operation");
const outputElement = document.getElementById("output");

function getResult() {
    // convert inputs to numeric values
    const valueA = parseFloat(inputElementA.value);
    const valueB = parseFloat(inputElementB.value);

    const operationValue = operationElement.value;

    // calculate output using selected operators 
    let output;

    if (operationValue === "add") {
        output = valueA + valueB;
    } else if (operationValue === "sub") {
        output = valueA - valueB;
    } else if (operationValue === "mul") {
        output = valueA * valueB;
    } else if (operationValue === "div") {
        output = valueA / valueB;
    }

    // set output value on elements
    outputElement.value = output
}
