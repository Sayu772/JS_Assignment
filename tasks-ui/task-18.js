// get elements
const inputElementDay = document.getElementById("day");
const outputElement = document.getElementById("output");

function getResult() {
    // convert input to lowercase
    const day = inputElementDay.value.toLowerCase();
    //Check Weekend
    const outputValue = day === "saturday" || day === "sunday";
    // set output value on element
    outputElement.value = outputValue;
}
