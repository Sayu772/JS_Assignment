// get elements
const inputElementAge = document.getElementById("age")
const outputElement = document.getElementById("output")

function getResult() {
    // convert input to numeric value
    const ageValue = parseInt(inputElementAge.value);
    //Check Age Eligibility
    const outputValue = ageValue >= 18;
    // set output value on element
    outputElement.value = outputValue;
}
