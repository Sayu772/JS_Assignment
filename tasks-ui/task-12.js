// get elements
const inputElementSalary = document.getElementById("salary")
const outputElement = document.getElementById("output")

function getIncreasedSalary() {
    // convert input to numeric value
    let salaryValue = parseInt(inputElementSalary.value);
    //Increase Salary
    salaryValue += 5000;
    // set output value on element
    outputElement.value = salaryValue;
}
