// input string value
const number = prompt("Enter the number");

//convert into numeric value
const num = parseInt(number);

let total = 0;

for (let sum = 1; sum <= num; sum++) {
    total += sum;
}

console.log(total);
