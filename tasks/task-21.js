//input string values
const a = prompt("Enter A");
const b = prompt("Enter B");

//convert inputs to numeric values
const valueA = parseInt(a);
const valueB = parseInt(b);

let output;

//find the largest number
if (valueA === valueB) {
    output = "Both numbers are equal";
} else {
    if (valueA > valueB) {
        output = valueA;
    } else {
        output = valueB;
    }
}

console.log(output);
