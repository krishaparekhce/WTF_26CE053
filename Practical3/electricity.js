// Function to calculate slab-wise electricity charges

function calculateElectricityCharge(units) {

    let charge = 0;

    if (units <= 100) {

        charge = units * 1.50;

    } else if (units <= 200) {

        charge = 100 * 1.50 +
            (units - 100) * 2.50;

    } else if (units <= 300) {

        charge = 100 * 1.50 +
            100 * 2.50 +
            (units - 200) * 4.00;

    } else {

        charge = 100 * 1.50 +
            100 * 2.50 +
            100 * 4.00 +
            (units - 300) * 6.00;
    }

    return charge;
}


// Main bill generation function

function generateBill() {

    const fixedCharge = 50;

    let name =
        document.getElementById("consumerName").value.trim();

    let previous =
        document.getElementById(
            "previousReading"
        ).valueAsNumber;

    let current =
        document.getElementById(
            "currentReading"
        ).valueAsNumber;

    let resultBox =
        document.getElementById("electricityResult");

    if (name === "" ||
        !Number.isFinite(previous) ||
        !Number.isFinite(current) ||
        previous < 0 ||
        current < previous) {

        resultBox.textContent =
            "Please enter valid consumer details.";

        return;
    }

    let units = current - previous;

    let energyCharge =
        calculateElectricityCharge(units);

    let totalBill = energyCharge + fixedCharge;

    resultBox.style.whiteSpace = "pre-line";

    resultBox.textContent =
        `ELECTRICITY BILL

Consumer Name: ${name}
Previous Reading: ${previous}
Current Reading: ${current}
Units Consumed: ${units}
Energy Charges: ₹${energyCharge.toFixed(2)}
Fixed Charges: ₹${fixedCharge.toFixed(2)}

Total Payable: ₹${totalBill.toFixed(2)}`;
}