// get elements
const inputElementDay = document.getElementById("day")
const outputElement = document.getElementById("output")

function getDay() {
    // convert input to numeric value
    const dayValue = parseInt(inputElementDay.value);

    //check the day of the week
    let output;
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

    // set output value on element
    outputElement.value = output;
}
