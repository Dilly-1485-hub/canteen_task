/* =====================================
   RGUKT CANTEEN - MAIN JAVASCRIPT
===================================== */


/* 1. CANTEEN VARIABLES */

// const stores fixed values
const canteenName = "RGUKT Canteen";
const gstRate = 5;
const discountRate = 10;

// let stores values that can change
let cart = [];
let cartItems = 0;


/* 2. FOOD DATA */

const foodMenu = [
    { name: "Veg Fried Rice", price: 80, category: "meals" },
    { name: "Chicken Biryani", price: 150, category: "meals" },
    { name: "Masala Dosa", price: 60, category: "meals" },
    { name: "Sandwich", price: 50, category: "snacks" },
    { name: "Fresh Juice", price: 40, category: "drinks" }
];


/* 3. BILL CALCULATION FUNCTIONS */

// Function declaration: calculates item subtotal
function calculateSubtotal(price, quantity) {
    return price * quantity;
}

// Function expression: calculates GST
const calculateGST = function(amount) {
    return amount * gstRate / 100;
};

// Arrow function: calculates discount
const calculateDiscount = (amount) => {
    return amount * discountRate / 100;
};


/* 4. ADD FOOD TO CART */

// Called when the customer clicks Add to Cart
function addToCart(name, price) {

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();

    // Custom event when cart changes
    document.dispatchEvent(new Event("cartUpdated"));
}


/* 5. DISPLAY CART */

function displayCart() {

    const cartContainer = document.getElementById("cartItems");
    cartContainer.replaceChildren();

    cartItems = 0;

    if (cart.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-cart";
        emptyMessage.textContent =
            "Your cart is empty. Add some food!";

        cartContainer.appendChild(emptyMessage);
    }

    cart.forEach((item, index) => {

        cartItems += item.quantity;

        const cartRow = document.createElement("div");
        cartRow.className = "cart-item";

        const itemInfo = document.createElement("div");

        const itemName = document.createElement("h4");
        itemName.textContent = item.name;

        const itemPrice = document.createElement("p");
        itemPrice.textContent =
            `₹${item.price} × ${item.quantity} = ₹${calculateSubtotal(item.price, item.quantity)}`;

        itemInfo.appendChild(itemName);
        itemInfo.appendChild(itemPrice);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const decreaseButton = document.createElement("button");
        decreaseButton.textContent = "−";
        decreaseButton.setAttribute("aria-label", `Decrease ${item.name}`);
        decreaseButton.addEventListener("click", () => {
            changeQuantity(index, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increaseButton = document.createElement("button");
        increaseButton.textContent = "+";
        increaseButton.setAttribute("aria-label", `Increase ${item.name}`);
        increaseButton.addEventListener("click", () => {
            changeQuantity(index, 1);
        });

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";
        removeButton.addEventListener("click", () => {
            removeItem(index);
        });

        controls.appendChild(decreaseButton);
        controls.appendChild(quantity);
        controls.appendChild(increaseButton);
        controls.appendChild(removeButton);

        cartRow.appendChild(itemInfo);
        cartRow.appendChild(controls);

        cartContainer.appendChild(cartRow);
    });

    document.getElementById("cartCount").textContent = cartItems;

    calculateBill();
}


/* 6. CHANGE FOOD QUANTITY */

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();

    document.dispatchEvent(new Event("cartUpdated"));
}


/* 7. REMOVE FOOD ITEM */

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

    document.dispatchEvent(new Event("cartUpdated"));
}


/* 8. CALCULATE FINAL BILL */

function calculateBill() {

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += calculateSubtotal(item.price, item.quantity);
    });

    const discount = calculateDiscount(subtotal);

    const amountAfterDiscount = subtotal - discount;

    const gst = calculateGST(amountAfterDiscount);

    const finalAmount = amountAfterDiscount + gst;

    document.getElementById("subtotal").textContent =
        `₹${subtotal.toFixed(2)}`;

    document.getElementById("discount").textContent =
        `₹${discount.toFixed(2)}`;

    document.getElementById("gst").textContent =
        `₹${gst.toFixed(2)}`;

    document.getElementById("totalAmount").textContent =
        `₹${finalAmount.toFixed(2)}`;
}


/* 9. CLEAR CART */

document.getElementById("clearCartBtn").addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is already empty!");
        return;
    }

    const clearChoice = confirm(
        "Are you sure you want to clear your cart?"
    );

    if (clearChoice) {
        cart = [];
        displayCart();

        document.dispatchEvent(new Event("cartUpdated"));

        document.getElementById("orderMessage").textContent =
            "Your cart has been cleared.";
    }
});


/* 10. SEARCH FOOD ITEMS */

// Search using food name
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", filterFood);


/* 11. FILTER FOOD BY CATEGORY */

document.getElementById("categoryFilter")
    .addEventListener("change", filterFood);


function filterFood() {

    const searchText =
        document.getElementById("searchInput").value.toLowerCase();

    const selectedCategory =
        document.getElementById("categoryFilter").value;

    const foodCards = document.querySelectorAll(".food-card");

    let visibleCount = 0;

    foodCards.forEach(card => {

        const foodName =
            card.querySelector("h3").textContent.toLowerCase();

        const foodCategory = card.dataset.category;

        const matchesName = foodName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            selectedCategory === foodCategory;

        if (matchesName && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").hidden =
        visibleCount !== 0;
}


/* 12. PLACE ORDER */

document.getElementById("orderBtn").addEventListener("click", placeOrder);

function placeOrder() {

    if (cart.length === 0) {
        alert("Please add food items before placing your order!");
        return;
    }

    // Confirm popup
    const confirmation = confirm(
        "Do you want to place your food order?"
    );

    if (!confirmation) {
        document.getElementById("orderMessage").textContent =
            "Order cancelled.";
        return;
    }

    // Prompt popup to collect customer name
    const customerName = prompt("Please enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter a valid customer name.");
        return;
    }

    const finalAmount =
        document.getElementById("totalAmount").textContent;

    // Custom order event
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            customer: customerName.trim(),
            amount: finalAmount
        }
    });

    document.dispatchEvent(orderEvent);
}


/* 13. ORDER SUCCESS NOTIFICATION */

document.addEventListener("orderPlaced", function(event) {

    const customerName = event.detail.customer;
    const amount = event.detail.amount;

    document.getElementById("orderMessage").textContent =
        `Thank you, ${customerName}! Your order has been placed.`;

    alert(
        `Order placed successfully!\n\nCustomer: ${customerName}\nTotal: ${amount}\n\nThank you for choosing ${canteenName}!`
    );

    cart = [];
    displayCart();

    document.dispatchEvent(new Event("cartUpdated"));
});


/* 14. CART UPDATE NOTIFICATION */

document.addEventListener("cartUpdated", function() {

    console.log("RGUKT Canteen cart updated!");

});


/* 15. WELCOME MESSAGE */

function welcomeCustomer() {

    alert(`Welcome to ${canteenName}! Enjoy your food.`);
}


/* 16. TYPEWRITER.JS ANIMATION */

if (typeof Typewriter !== "undefined") {

    const typewriter = new Typewriter(
        document.getElementById("typewriter"),
        {
            loop: true,
            delay: 55,
            deleteSpeed: 30
        }
    );

    typewriter
        .typeString("Order Your Favourite Food!")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Fresh Food, Happy Campus!")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Delicious Meals at Best Prices!")
        .pauseFor(1500)
        .deleteAll()
        .start();
}


/* 17. PARTICLES.JS BACKGROUND */

if (typeof particlesJS !== "undefined") {

    particlesJS("particles-js", {

        particles: {
            number: {
                value: 55,
                density: {
                    enable: true,
                    value_area: 800
                }
            },

            color: {
                value: "#ffffff"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.5
            },

            size: {
                value: 3,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 140,
                color: "#ffffff",
                opacity: 0.3,
                width: 1
            },

            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out"
            }
        },

        interactivity: {
            detect_on: "canvas",

            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                },

                resize: true
            },

            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.8
                    }
                },

                push: {
                    particles_nb: 4
                }
            }
        },

        retina_detect: true
    });
}


/* 18. VANILLA TILT.JS FOOD CARD ANIMATION */

if (typeof VanillaTilt !== "undefined") {

    VanillaTilt.init(
        document.querySelectorAll(".food-card"),
        {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
            scale: 1.03
        }
    );
}


/* 19. INITIALIZE CANTEEN APPLICATION */

// IIFE: runs automatically when the script loads
(function initializeCanteen() {

    console.log(`${canteenName} application started`);

    displayCart();

})();