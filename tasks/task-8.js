//input string values
const total = prompt("Enter the total amount");
const paid = prompt("Enter the paid amount");

//convert inputs to numeric values
const totalAmount = parseFloat(total);
const paidAmount = parseFloat(paid);

//Remaining balance
const output = totalAmount - paidAmount;

console.log(output);
