const score = Number(prompt("Enter your course assessment score (0-100):"));
const resultEl = document.getElementById("gradeResult");

if (isNaN(score) || score < 0 || score > 100) {
    resultEl.textContent = "Invalid input. Please enter a number between 0 and 100.";
} else {
    let grade;
    let remark;

    if (score <= 39) {
        grade = 0;
        remark = "Poor - Needs significant improvement";
    } else if (score <= 51) {
        grade = 1;
        remark = "Fair - Room for improvement";
    } else if (score <= 63) {
        grade = 2;
        remark = "Average - Adequate performance";
    } else if (score <= 75) {
        grade = 3;
        remark = "Good - Solid understanding";
    } else if (score <= 87) {
        grade = 4;
        remark = "Very Good - Above average work";
    } else {
        grade = 5;
        remark = "Excellent - Outstanding achievement";
    }

    resultEl.textContent = `Score: ${score} - Grade: ${grade} (${remark})`;
}
