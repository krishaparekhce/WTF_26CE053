// Global variables

let cart = [];

const gstRate = 18;


// Function to add products

function addProduct() {

    let name =
        document.getElementById("productName").value.trim();

    let price =
        document.getElementById("price").valueAsNumber;

    let quantity =
        document.getElementById("quantity").valueAsNumber;

    if (name === "" ||
        !Number.isFinite(price) ||
        !Number.isInteger(quantity) ||
        price <= 0 || quantity <= 0) {

        alert("Please enter valid product details.");

        return;
    }

    let product = {
        name: name,
        price: price,
        quantity: quantity
    };

    cart.push(product);

    displayCart();

    document.getElementById("productName").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "";

    document.getElementById("shoppingResult").textContent = "";
}


// Function to display cart

function displayCart() {

    let output = "SHOPPING CART\n\n";

    for (let i = 0; i < cart.length; i++) {

        let product = cart[i];

        let amount =
            product.price * product.quantity;

        output +=
            `${i + 1}. ${product.name}\n` +
            `${product.quantity} × ₹${product.price.toFixed(2)}` +
            ` = ₹${amount.toFixed(2)}\n\n`;
    }

    let resultBox =
        document.getElementById("cartResult");

    resultBox.style.whiteSpace = "pre-line";

    resultBox.textContent = output;
}


// Function to calculate discount

function calculateDiscount(total) {

    if (total >= 10000) {

        return 15;

    } else if (total >= 5000) {

        return 10;

    } else if (total >= 1000) {

        return 5;

    } else {

        return 0;
    }
}


// Function to generate final shopping bill

function generateShoppingBill() {

    let customer =
        document.getElementById("customerName").value.trim();

    let resultBox =
        document.getElementById("shoppingResult");

    if (customer === "" || cart.length === 0) {

        resultBox.textContent =
            "Enter customer name and add products.";

        return;
    }

    let total = 0;

    let i = 0;

    // While loop

    while (i < cart.length) {

        total += cart[i].price * cart[i].quantity;

        i++;
    }

    let discountRate = calculateDiscount(total);

    let discountAmount = total * discountRate / 100;

    let discountedTotal = total - discountAmount;

    let gstAmount = discountedTotal * gstRate / 100;

    let finalAmount = discountedTotal + gstAmount;

    resultBox.style.whiteSpace = "pre-line";

    resultBox.textContent =
        `SMART SHOPPING CENTRE

Customer Name: ${customer}
Total Product Entries: ${cart.length}

Subtotal: ₹${total.toFixed(2)}
Discount (${discountRate}%): ₹${discountAmount.toFixed(2)}
Discounted Amount: ₹${discountedTotal.toFixed(2)}
GST (${gstRate}%): ₹${gstAmount.toFixed(2)}

Final Payable Amount: ₹${finalAmount.toFixed(2)}

Thank you for shopping!`;
}


// Function to clear shopping cart

function clearCart() {

    cart = [];

    document.getElementById("cartResult").textContent = "";

    document.getElementById("shoppingResult").textContent = "";

    alert("Shopping cart cleared successfully.");
}