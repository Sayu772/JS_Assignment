//input string value
const number = prompt("Enter the number");

//convert input to numeric value
const num = parseInt(number);

let output;

if (num >= 0) {
    output = "Positive";
} else {
    output = "Negative";
}

console.log(output);
