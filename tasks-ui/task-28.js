// get elements
const inputElementAge = document.getElementById("age");
const inputElementIsMember = document.getElementById("isMember");
const outputElement = document.getElementById("output");

function getResult() {
    // convert input into numeric value
    const ageValue = parseInt(inputElementAge.value);

    const isMember = inputElementIsMember.value;

    // check discount eligibility
    const hasDiscount = ageValue < 18 || isMember === "yes";

    // set output message
    let output;
    if (hasDiscount) {
        output = "Discount available";
    } else {
        output = "No discount available";
    }

    // set output value on element
    outputElement.value = output;
}
