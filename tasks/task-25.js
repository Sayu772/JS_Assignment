//input string values
const a = prompt("Enter first number ");
const b = prompt("Enter second number ");
const operator = prompt("Enter the operator (+,-,*,/)");

//convert inputs to numeric values
const num1 = parseInt(a);
const num2 = parseInt(b);

let output;

//Calculate output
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

console.log(output);
