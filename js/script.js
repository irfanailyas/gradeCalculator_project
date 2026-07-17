/**
 * JavaScript Grade Calculator
 * Part of Simple Grade Calculator with Conditional Statements Assignment
 */

//Function to get marks for a subject
function calcGrade() {
    let subject1 = Number(prompt("Enter the mark for Maths :"));
    let subject2 = Number(prompt("Enter the mark for English :"));
    let subject3 = Number(prompt("Enter the mark for Hindi :"));
    let subject4 = Number(prompt("Enter the mark for Social :"));
    let subject5 = Number(prompt("Enter the mark for Science :"));

    //Calculate the total marks
    let total = subject1 + subject2 + subject3 + subject4 + subject5;

    //Calculate the average of marks
    let avg = total / 5;

    //Declare a variable to store Grade
    let grade;

    //Conditions to check and display the Grade
    if (avg >= 90) {
        grade = "A+";
    } else if (avg >= 80) {
        grade = "A";
    } else if (avg >= 70) {
        grade = "B";
    } else if (avg >= 60) {
        grade = "C";
    } else if (avg >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }



//To display the grade using alert()
 alert(
        "Grade Calculator Result\n\n" +
        "Total Marks : " + total +
        "\nAverage Marks : " + avg.toFixed(2) +
        "\nGrade : " + grade
      );

}


