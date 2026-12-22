//input string values
const day = prompt("Enter the day");

//convert inputs to numeric values
const dayValue = parseInt(day);

let output;

//check the day of the week
switch (dayValue) {
    case 1:
        output = "Monday";
        break;
    case 2:
        output = "Tuesday";
        break;
    case 3:
        output = "Wednesday";
        break;
    case 4:
        output = "Thursday";
        break;
    case 5:
        output = "Friday";
        break;
    case 6:
        output = "Saturday";
        break;
    case 7:
        output = "Sunday";
        break;
    default:
        output = "Invalid day";
}

console.log(output);
