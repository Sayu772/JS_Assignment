// get elements
const inputElementTotal = document.getElementById("total")
const inputElementPaid = document.getElementById("paid")
const outputElement = document.getElementById("output")

function getBalance() {
    // convert inputs to numeric values
    const totalValue = parseInt(inputElementTotal.value);
    const paidValue = parseInt(inputElementPaid.value);
    //Remaining balance
    const valueOutput = totalValue - paidValue;
    // set output value on element
    outputElement.value = valueOutput
}
