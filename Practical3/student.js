// Function to calculate grade

function calculateGrade(percentage, passed) {

    if (!passed) {
        return "F";
    } else if (percentage >= 90) {
        return "A+";
    } else if (percentage >= 80) {
        return "A";
    } else if (percentage >= 70) {
        return "B";
    } else if (percentage >= 60) {
        return "C";
    } else if (percentage >= 50) {
        return "D";
    } else {
        return "E";
    }
}


// Function to calculate classification

function classifyStudent(percentage, passed) {

    if (!passed) {
        return "Fail";
    } else if (percentage >= 75) {
        return "Distinction";
    } else if (percentage >= 60) {
        return "First Class";
    } else if (percentage >= 50) {
        return "Second Class";
    } else {
        return "Pass Class";
    }
}


// Main result calculation function

function calculateResult() {

    const totalMaximumMarks = 500;

    const passingMarks = 35;

    let name =
        document.getElementById("studentName").value.trim();

    let subjects = [
        "maths", "cpf", "beee", "wtf", "english"
    ];

    let total = 0;

    let passed = true;

    let resultBox =
        document.getElementById("studentResult");

    if (name === "") {

        resultBox.textContent =
            "Please enter the student name.";

        return;
    }

    // Loop for accepting subject marks

    for (let i = 0; i < subjects.length; i++) {

        let marks =
            document.getElementById(
                subjects[i]
            ).valueAsNumber;

        if (!Number.isFinite(marks) ||
            marks < 0 || marks > 100) {

            resultBox.textContent =
                "Enter valid marks between 0 and 100.";

            return;
        }

        total += marks;

        if (marks < passingMarks) {

            passed = false;
        }
    }

    let percentage =
        total / totalMaximumMarks * 100;

    let grade =
        calculateGrade(percentage, passed);

    let classification =
        classifyStudent(percentage, passed);

    let status = passed ? "PASS" : "FAIL";

    resultBox.style.whiteSpace = "pre-line";

    resultBox.textContent =
        `Student Name: ${name}
Total Marks: ${total}/500
Percentage: ${percentage.toFixed(2)}%
Grade: ${grade}
Classification: ${classification}
Result: ${status}`;
}