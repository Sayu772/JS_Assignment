//input string value
const number = prompt("Enter the number");

//convert input to numeric value
const num = parseInt(number);

//Check if the number is even or odd
const output = (num % 2 === 0) ? "Even": "Odd";

console.log(output);
