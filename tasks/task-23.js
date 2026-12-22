//input string values
const age = prompt("Enter the age");

//convert inputs to numeric values
const numericAge = parseInt(age);

let output;

//Check voting eligibility
if(numericAge>=18 && numericAge<=120){
    output = "Eligible to vote";
}else{
    output = "Not eligible to vote";
}

console.log(output);
