// Selecting elements using DOM methods

const title = document.getElementById("title");

const products = document.getElementsByClassName("product");

const headings = document.getElementsByTagName("h2");

const header = document.querySelector("header");

const buttons = document.querySelectorAll(".addBtn");

const cart = document.getElementById("cart");

const message = document.getElementById("message");


// Modifying CSS styles

for (let i = 0; i < headings.length; i++) {
    headings[i].style.fontStyle = "italic";
}


// Click event - Change theme

document.getElementById("themeBtn")
.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    message.textContent = "Theme changed successfully!";
});


// Double-click event - Modify heading

title.addEventListener("dblclick", function () {

    title.textContent = "Welcome to ShopEase!";
    header.style.backgroundColor = "purple";
});


// Mouseover and mouseout events

for (let i = 0; i < products.length; i++) {

    products[i].addEventListener("mouseover", function () {

        this.style.borderColor = "orange";
        this.style.transform = "scale(1.05)";
    });

    products[i].addEventListener("mouseout", function () {

        this.style.borderColor = "gray";
        this.style.transform = "scale(1)";
    });
}


// Click event - Add products to cart

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        let productName = this.getAttribute("data-product");

        // Create new element
        let item = document.createElement("li");

        item.textContent = productName;

        let removeBtn = document.createElement("button");

        removeBtn.textContent = "Remove";

        // Remove individual cart item
        removeBtn.addEventListener("click", function () {

            item.remove();

            message.textContent = productName + " removed!";
        });

        // Append elements
        item.appendChild(removeBtn);

        cart.appendChild(item);

        message.textContent = productName + " added to cart!";
    });
});


// Remove all cart items

document.getElementById("clearBtn")
.addEventListener("click", function () {

    while (cart.firstChild) {
        cart.removeChild(cart.firstChild);
    }

    message.textContent = "Cart cleared successfully!";
});


// Replace an existing element

document.getElementById("replaceBtn")
.addEventListener("click", function () {

    if (cart.firstElementChild) {

        let newItem = document.createElement("li");

        newItem.textContent = "Gift Voucher";

        let removeBtn = document.createElement("button");

        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function () {
            newItem.remove();
            message.textContent = "Gift Voucher removed!";
        });

        newItem.appendChild(removeBtn);

        cart.replaceChild(newItem, cart.firstElementChild);

        message.textContent = "First item replaced!";
    }
    else {
        message.textContent = "Cart is empty!";
    }
});


// Change event - Product image preview

document.getElementById("productSelect")
.addEventListener("change", function () {

    document.getElementById("preview")
    .setAttribute("src", this.value);

    message.textContent = "Product preview updated!";
});


// Keyboard events

const feedback = document.getElementById("feedback");

feedback.addEventListener("keydown", function () {

    message.textContent = "Typing...";
});

feedback.addEventListener("keyup", function () {

    document.getElementById("liveText").textContent =
        "Your feedback: " + feedback.value;
});


// Form submit event

document.getElementById("feedbackForm")
.addEventListener("submit", function (event) {

    event.preventDefault();

    message.textContent = "Thank you for your feedback!";

    feedback.value = "";

    document.getElementById("liveText").textContent = "";
});