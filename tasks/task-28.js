//input string values
const age = prompt("Enter Age");
const isMember = prompt("Are you a member? (yes/no)");

// convert input into numeric value
const ageValue = parseInt(age);

// check discount eligibility
const hasDiscount = ageValue < 18 || isMember === "yes";

let output;

if (hasDiscount) {
    output = "Discount available";
} else {
    output = "No discount available";
}
console.log(output);
