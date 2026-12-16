//input string values
const total =prompt("Enter the total amount");
const paid =prompt("Enter the paid amount");

//convert inputs to numeric values
const tot = parseFloat(total);
const pd = parseFloat(paid);

//Remaining balance
const output = tot - pd;

console.log(output);