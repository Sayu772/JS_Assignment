// get elements
const inputElementA = document.getElementById("a")
const inputElementB = document.getElementById("b")
const outputElement = document.getElementById("output")

// define as a function so we can bind into the button
function getTotal() {
  // convert inputs to numeric values
  const valueA = parseInt(inputElementA.value);
  const valueB = parseInt(inputElementB.value);
  //addition
  const valueOutput = valueA + valueB;
  // set output value on element
  outputElement.value = valueOutput
}
