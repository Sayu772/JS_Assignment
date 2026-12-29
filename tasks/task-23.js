//input string value
const age = prompt("Enter the age");

//convert input to numeric value
const AgeValue = parseInt(age);

let output;

//Check voting eligibility
if (AgeValue >= 18 && AgeValue <= 120) {
    output = "Eligible to vote";
} else {
    output = "Not eligible to vote";
}

console.log(output);
