//input string value
const number = prompt("Enter the number");

//convert into numeric value
const num = parseInt(number);

// check number range validity
const isInvalid = !(num >= 10 && num <= 50);

let output;

if (isInvalid) {
    output = "Invalid number";
} else {
    output = "Valid number";
}

console.log(output);
