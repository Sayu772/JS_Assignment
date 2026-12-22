//input string values
const m = prompt("Enter Marks");

//convert inputs to numeric values
const marks = parseInt(m);

let grade;

//Calculate grades
if (marks >= 75) {
    grade = "A";
} else if (marks >= 65) {
    grade = "B";
} else if (marks >= 50) {
    grade = "C";
} else if (marks >= 35) {
    grade = "S";
} else {
    grade = "F"
}


console.log(grade);
