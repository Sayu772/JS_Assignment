//input string value
const num = prompt("Enter the number");

//convert input to numeric value
const age = parseInt(num);

//check age eligibility
const grade = age > 10 && age < 100;

console.log(grade);
