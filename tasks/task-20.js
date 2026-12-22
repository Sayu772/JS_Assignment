//input string value
const number = prompt("Enter the number");

//convert input to numeric value
const num = parseInt(number);

let output;

//Check if the number is even or odd
if (num % 2 === 0) {
    output = "Even";
} else {
    output = "Odd";
}

console.log(output);
