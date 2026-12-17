//input string values
const base =prompt("Enter base number");
const exponent =prompt("Enter exponent");

//convert inputs to numeric values
const bs = parseInt(base);
const ex = parseInt(exponent);

//power
const output = bs ** ex;

console.log(output);