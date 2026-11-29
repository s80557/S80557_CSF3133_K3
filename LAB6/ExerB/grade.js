// -ERRORS-
// Error 1 (grade.html, Line 9): Changed "checkMark()" to "return checkMark()" so the form will not submit if the input is invalid.
// Error 2 (grade.html, Line 17): Changed "showtable()" to "showTable()" because JavaScript is case-sensitive.
// Error 3 (grade.html, Line 19): Changed "grades.js" to "grade.js" because the correct file name is grade.js.
// Error 4 (grade.js, Line 9): Changed "isNan()" to "isNaN()" because the spelling and capital letters were wrong.
// Error 5 (grade.js, Line 14): Changed "&&" to "||" so marks below 0 or above 100 will be rejected.
// Error 6 (grade.js, Line 30): Changed "style.colour" to "style.color" because the correct CSS property is color.
// Error 7 (grade.js, Line 31): Changed "return true" to "return false" to stop the form from refreshing the page and losing the result.
// Error 8 (grade.js, Line 38): Changed "i = 1" to "i = 0" so the first item in the array will not be skipped.
// Error 9 (grade.js, Line 42): Changed "innerHtml" to "innerHTML" because the correct spelling uses capital letters.

function checkMark() {
    let name = document.forms["gradeForm"]["name"].value;
    let mark = document.forms["gradeForm"]["mark"].value;

    if (name == "") {
        alert("Name must be filled out.");
        return false;
    }
    //empty mark check (must come before isNaN, because isNaN("") is false)
    if (mark == "") {
        alert("Mark field cannot be empty.");
        return false;
    }
    if (isNaN(mark)) {// isNan -> isNaN
        alert("Please enter a valid numeric value.");
        return false;
    }
    mark = parseInt(mark);
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }
    let grade;
    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }
    document.getElementById("result").innerHTML =
        name + " got grade " + grade;
    // colour depends on the grade
    let colour;
    if (grade === "A" || grade === "B") {
        colour = "green";
    } else if (grade === "C") {
        colour = "orange";
    } else {
        colour = "red";
    }
    document.getElementById("result").style.color = colour;

    // P show the date and time the grade was checked, using Date()
    document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();
    return false;
}

function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";
    for (let i = 0; i < grades.length; i++) {   // Fix 8: i = 1 -> i = 0
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] +
"</td></tr>";
    }
    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;   // Fix 9: innerHtml -> innerHTML
}

// put a random whole number from 0 to 100 into the mark field
function randomMark() {
    document.getElementById("mark").value = Math.floor(Math.random() * 101);
}