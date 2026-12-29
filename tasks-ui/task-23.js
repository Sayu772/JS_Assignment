// get elements
const inputElementAge = document.getElementById("age")
const outputElement = document.getElementById("output")

function getVotingEligibility() {
    // convert input to numeric value
    const AgeValue = parseInt(inputElementAge.value);

    //Check voting eligibility
    let output;
    if (AgeValue >= 18 && AgeValue <= 120) {
        output = "Eligible to vote";
    } else {
        output = "Not eligible to vote";
    }

    // set output value on element
    outputElement.value = output;
}
