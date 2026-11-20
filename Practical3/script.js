// Demonstration of global variables

var bankName = "Secure Bank Ltd.";

let accountBalance = 10000;

const minimumIncome = 25000;
const minimumCreditScore = 700;


// Function to accept numerical input

function getNumber(id) {
    return document.getElementById(id).valueAsNumber;
}


// Function to display output dynamically

function displayResult(id, message) {
    document.getElementById(id).innerHTML = message;
}


// 1. Loan Eligibility Checker

function checkEligibility() {

    let age = getNumber("age");
    let income = getNumber("income");
    let creditScore = getNumber("creditScore");

    // Logical and relational operators

    if (!Number.isFinite(age) ||
        !Number.isFinite(income) ||
        !Number.isFinite(creditScore) ||
        age <= 0 || income < 0 ||
        creditScore < 300 || creditScore > 900) {

        displayResult(
            "loanResult",
            "Please enter valid details."
        );

        return;
    }

    // If-else and nested if statements

    if (age >= 21 && age <= 60) {

        if (income >= minimumIncome) {

            if (creditScore >= minimumCreditScore) {

                displayResult(
                    "loanResult",
                    "<span class='success'>" +
                    "Congratulations! You are eligible " +
                    "for a loan.</span>"
                );

            } else {

                displayResult(
                    "loanResult",
                    "Loan rejected: Low credit score."
                );
            }

        } else {

            displayResult(
                "loanResult",
                "Loan rejected: Insufficient income."
            );
        }

    } else {

        displayResult(
            "loanResult",
            "Loan rejected: Age criteria not satisfied."
        );
    }
}


// 2. EMI Calculation Function
// Function with parameters and return value

function calculateEMI(principal, rate, years) {

    let monthlyRate = rate / (12 * 100);
    let months = years * 12;

    if (monthlyRate === 0) {
        return principal / months;
    }

    let emi =
        principal * monthlyRate *
        Math.pow(1 + monthlyRate, months) /
        (Math.pow(1 + monthlyRate, months) - 1);

    return emi;
}


// Function to display EMI

function showEMI() {

    let principal = getNumber("loanAmount");
    let rate = getNumber("emiRate");
    let years = getNumber("loanYears");

    if (!Number.isFinite(principal) ||
        !Number.isFinite(rate) ||
        !Number.isFinite(years) ||
        principal <= 0 || rate < 0 ||
        years <= 0) {

        displayResult(
            "emiResult",
            "Please enter valid loan details."
        );

        return;
    }

    let emi = calculateEMI(principal, rate, years);

    let totalPayment = emi * years * 12;

    let totalInterest = totalPayment - principal;

    displayResult(
        "emiResult",
        `Monthly EMI: ₹${emi.toFixed(2)}<br>
         Total Payment: ₹${totalPayment.toFixed(2)}<br>
         Total Interest: ₹${totalInterest.toFixed(2)}`
    );
}


// 3. Simple Interest Function

function simpleInterest(principal, rate, time) {

    return (principal * rate * time) / 100;
}


// Compound Interest Function

function compoundInterest(principal, rate, time) {

    return principal *
        Math.pow(1 + rate / 100, time) - principal;
}


// Interest Calculator using switch

function calculateInterest() {

    let principal = getNumber("principal");
    let rate = getNumber("interestRate");
    let time = getNumber("interestYears");

    let type =
        document.getElementById("interestType").value;

    let interest;

    if (!Number.isFinite(principal) ||
        !Number.isFinite(rate) ||
        !Number.isFinite(time) ||
        principal <= 0 || rate < 0 || time <= 0) {

        displayResult(
            "interestResult",
            "Please enter valid values."
        );

        return;
    }

    // Switch statement

    switch (type) {

        case "simple":

            interest =
                simpleInterest(principal, rate, time);

            break;

        case "compound":

            interest =
                compoundInterest(principal, rate, time);

            break;

        default:

            displayResult(
                "interestResult",
                "Invalid interest type."
            );

            return;
    }

    let totalAmount = principal + interest;

    displayResult(
        "interestResult",
        `Interest Earned: ₹${interest.toFixed(2)}<br>
         Total Amount: ₹${totalAmount.toFixed(2)}`
    );
}


// 4. Account Balance Utility

function performTransaction() {

    let amount = getNumber("transactionAmount");

    let type =
        document.getElementById("transactionType").value;

    let message;

    if (type !== "balance" &&
        (!Number.isFinite(amount) || amount <= 0)) {

        displayResult(
            "accountResult",
            "Enter a valid transaction amount."
        );

        return;
    }

    switch (type) {

        case "deposit":

            // Assignment operator

            accountBalance += amount;

            message = "Deposit successful.";

            break;

        case "withdraw":

            if (amount <= accountBalance) {

                accountBalance -= amount;

                message = "Withdrawal successful.";

            } else {

                message = "Insufficient balance.";
            }

            break;

        case "balance":

            message = "Current account balance:";

            break;

        default:

            message = "Invalid transaction.";
    }

    // Conditional or ternary operator

    let status = accountBalance >= 1000
        ? "Minimum balance maintained"
        : "Low balance warning";

    displayResult(
        "accountResult",
        `${message}<br>
         Balance: ₹${accountBalance.toFixed(2)}<br>
         Status: ${status}`
    );
}


// 5. Year-wise Interest Table using for loop

function generateInterestTable() {

    let principal = getNumber("depositAmount");
    let rate = getNumber("depositRate");
    let years = getNumber("depositYears");

    if (!Number.isFinite(principal) ||
        !Number.isFinite(rate) ||
        !Number.isInteger(years) ||
        principal <= 0 || rate < 0 ||
        years <= 0 || years > 100) {

        displayResult(
            "tableResult",
            "Enter valid values. Years must be 1–100."
        );

        return;
    }

    let table = `
        <table>
            <tr>
                <th>Year</th>
                <th>Interest (₹)</th>
                <th>Balance (₹)</th>
            </tr>
    `;

    let balance = principal;

    for (let year = 1; year <= years; year++) {

        let interest = balance * rate / 100;

        balance += interest;

        table += `
            <tr>
                <td>${year}</td>
                <td>${interest.toFixed(2)}</td>
                <td>${balance.toFixed(2)}</td>
            </tr>
        `;
    }

    table += "</table>";

    displayResult("tableResult", table);
}


// 6. Variable Scope Demonstration

function demonstrateScope() {

    let output = "";

    if (true) {

        var variableOne = "Function scoped variable";

        let variableTwo = "Block scoped variable";

        const variableThree = "Block scoped constant";

        output += `Inside the block:<br>`;

        output += `var: ${variableOne}<br>`;

        output += `let: ${variableTwo}<br>`;

        output += `const: ${variableThree}<br><br>`;
    }

    output += "Outside the block:<br>";

    output += `var: ${variableOne}<br>`;

    output += `let: ${typeof variableTwo}<br>`;

    output += `const: ${typeof variableThree}<br>`;

    output += `<br>Global variable: ${bankName}`;

    displayResult("scopeResult", output);
}


// 7. Loop Demonstration

function demonstrateLoops() {

    let output = "";

    // For loop

    output += "<b>For Loop: Account Numbers</b><br>";

    for (let i = 1; i <= 5; i++) {

        output += `Account ${1000 + i}<br>`;
    }


    // While loop

    output += "<br><b>While Loop: Monthly Savings</b><br>";

    let month = 1;

    let savings = 0;

    while (month <= 5) {

        savings += 1000;

        output += `Month ${month}: ₹${savings}<br>`;

        month++;
    }


    // Do-while loop

    output += "<br><b>Do-While Loop: Installments</b><br>";

    let installment = 1;

    do {

        output += `Installment ${installment}: ₹2000<br>`;

        installment++;

    } while (installment <= 3);


    displayResult("scopeResult", output);
}