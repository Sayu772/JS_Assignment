// get elements
const inputElementKm = document.getElementById("km")
const outputElement = document.getElementById("output")

function getMeters() {
    // convert input to numeric value
    const valueKm = parseInt(inputElementKm.value);
    //Convert km to m
    const valueOutput = valueKm * 1000;
    // set output value on element
    outputElement.value = valueOutput
}
