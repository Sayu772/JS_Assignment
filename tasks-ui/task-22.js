// get elements
const inputElementMarks = document.getElementById("marks")
const outputElement = document.getElementById("output")

function getGrade() {
    // convert input to numeric value
    const numericMarks = parseInt(inputElementMarks.value);

    //Calculate grades
    let grade;
    if (numericMarks >= 75) {
        grade = "A";
    } else if (numericMarks >= 65) {
        grade = "B";
    } else if (numericMarks >= 50) {
        grade = "C";
    } else if (numericMarks >= 35) {
        grade = "S";
    } else {
        grade = "F"
    }
    // set output value on element
    outputElement.value = grade;
}
