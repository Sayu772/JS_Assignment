// get elements
const inputElementPrice = document.getElementById("price")
const outputElement = document.getElementById("output")

function getCalculatedPrice() {
    // convert input to numeric value
    let priceValue = parseInt(inputElementPrice.value);
    //Apply Discount
    priceValue -= 1000;
    // set output value on element
    outputElement.value = priceValue;
}
