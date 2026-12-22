//input string value
const number = prompt("Enter the number");

//convert input to numeric value
const num = parseInt(number);

//Check if the number is positive or negative
const output = (num >= 0) ? "Positive" : "Negative";

console.log(output);
