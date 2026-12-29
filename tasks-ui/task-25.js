// get elements
const inputElementA = document.getElementById("a");
const inputElementB = document.getElementById("b");
const inputElementOperator = document.getElementById("operator");
const outputElement = document.getElementById("output");

function getResult() {
    // convert inputs to numeric values
    const num1 = parseInt(inputElementA.value);
    const num2 = parseInt(inputElementB.value);

    let operator = inputElementOperator.value;

    // Calculate output
    let output;
    switch (operator) {
        case "+":
            output = num1 + num2;
            break;
        case "-":
            output = num1 - num2;
            break;
        case "*":
            output = num1 * num2;
            break;
        case "/":
            output = num1 / num2;
            break;
        default:
            output = "Invalid operator";
    }

    // set output value on element
    outputElement.value = output
}
