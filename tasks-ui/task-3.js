// get elements
const inputElementA = document.getElementById("a")
const inputElementB = document.getElementById("b")
const outputElement = document.getElementById("output")

function getProduct() {
    // convert inputs to numeric values
    const valueA = parseInt(inputElementA.value);
    const valueB = parseInt(inputElementB.value);
    //multiplication
    const valueOutput = valueA * valueB;
    // set output value on element
    outputElement.value = valueOutput
}
