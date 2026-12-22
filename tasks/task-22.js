//input string values
const marks = prompt("Enter Marks");

//convert inputs to numeric values
const numericMarks = parseInt(marks);

let grade;

//Calculate grades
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

console.log(grade);
