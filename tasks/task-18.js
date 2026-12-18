//input string value
const day = prompt("Enter the day");

//convert input to lowercase
const lowercaseDay = day.toLowerCase();

//check
const output = lowercaseDay === "saturday" || lowercaseDay === "sunday";

console.log(output);
