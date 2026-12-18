//input string values
const base = prompt("Enter base number");
const exponent = prompt("Enter exponent");

//convert inputs to numeric values
const baseNumber = parseInt(base);
const exponentNumber = parseInt(exponent);

//power
const output = baseNumber ** exponentNumber;

console.log(output);
