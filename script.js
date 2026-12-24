


const canteenName = "Campus Café";
const gstRate = 5;

let cart = [];

console.log("Welcome to " + canteenName);




function welcome() {
    alert("Welcome to Campus Café!");
}




document.getElementById("scopeBtn").addEventListener("click", function () {

    // var variable
    var studentName = "Rahul";

    // let variable
    let studentAge = 20;

    // const variable
    const collegeName = "ABC College";

    // Global scope
    let globalMessage = "This is global scope";

    // Function scope
    function showFunctionScope() {
        var marks = 90;
        return "Function Scope: Marks = " + marks;
    }

    // Block scope
    let blockMessage = "";

    if (true) {
        let subject = "JavaScript";
        const grade = "A";

        blockMessage = "Block Scope: " + subject + ", Grade: " + grade;
    }

    // Lexical scope
    function outerFunction() {
        let message = "Hello";

        function innerFunction() {
            return message + " from Lexical Scope";
        }

        return innerFunction();
    }

    const output = `
        Student Name: ${studentName}
        Student Age: ${studentAge}
        College: ${collegeName}

        ${globalMessage}

        ${showFunctionScope()}

        ${blockMessage}

        ${outerFunction()}
    `;

    document.getElementById("scopeOutput").innerText = output;

    console.log(output);
});




// Function Declaration
function showDeclaration() {
    return "This is a Function Declaration";
}

document.getElementById("declarationBtn").addEventListener("click", function () {
    document.getElementById("functionOutput").innerText =
        showDeclaration();
});


// Function Expression
const showExpression = function () {
    return "This is a Function Expression";
};

document.getElementById("expressionBtn").addEventListener("click", function () {
    document.getElementById("functionOutput").innerText =
        showExpression();
});


// Arrow Function
const showArrow = () => {
    return "This is an Arrow Function";
};

document.getElementById("arrowBtn").addEventListener("click", function () {
    document.getElementById("functionOutput").innerText =
        showArrow();
});


// Anonymous Function
document.getElementById("anonymousBtn").addEventListener("click", function () {
    document.getElementById("functionOutput").innerText =
        "This is an Anonymous Function";
});


// IIFE - Immediately Invoked Function Expression
document.getElementById("iifeBtn").addEventListener("click", function () {

    const result = (function () {
        return "This is an IIFE Function";
    })();

    document.getElementById("functionOutput").innerText = result;
});


// Function with parameters and return value
function addNumbers(a, b) {
    return a + b;
}

console.log("Addition:", addNumbers(10, 20));




const mouseBtn = document.getElementById("mouseBtn");
const mouseOutput = document.getElementById("mouseOutput");

mouseBtn.addEventListener("click", function () {
    mouseOutput.innerText = "Mouse Click Event";
});

mouseBtn.addEventListener("dblclick", function () {
    mouseOutput.innerText = "Mouse Double Click Event";
});

mouseBtn.addEventListener("mouseover", function () {
    mouseOutput.innerText = "Mouse Over Event";
});

mouseBtn.addEventListener("mouseout", function () {
    mouseOutput.innerText = "Mouse Out Event";
});

mouseBtn.addEventListener("mousedown", function () {
    mouseOutput.innerText = "Mouse Down Event";
});

mouseBtn.addEventListener("mouseup", function () {
    mouseOutput.innerText = "Mouse Up Event";
});

mouseBtn.addEventListener("mousemove", function () {
    mouseOutput.innerText = "Mouse Move Event";
});




const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function (event) {
    keyboardOutput.innerText =
        "Key Down: " + event.key;
});

keyboardInput.addEventListener("keyup", function (event) {
    keyboardOutput.innerText =
        "Key Up: " + event.key;
});




const nameInput = document.getElementById("nameInput");
const formOutput = document.getElementById("formOutput");

nameInput.addEventListener("input", function () {
    formOutput.innerText =
        "You entered: " + nameInput.value;
});

nameInput.addEventListener("focus", function () {
    formOutput.innerText = "Input field is focused";
});

nameInput.addEventListener("blur", function () {
    formOutput.innerText = "Input field lost focus";
});

nameInput.addEventListener("change", function () {
    console.log("Input value changed:", nameInput.value);
});




function inlineEvent() {
    document.getElementById("triggerOutput").innerText =
        "Inline Event Handling Executed!";
}




const domBtn = document.getElementById("domBtn");

domBtn.onclick = function () {
    document.getElementById("triggerOutput").innerText =
        "DOM Event Property Executed!";
};



const listenerBtn = document.getElementById("listenerBtn");

function listenerMessage() {
    document.getElementById("triggerOutput").innerText =
        "Event Listener Added Successfully!";
}

listenerBtn.addEventListener("click", listenerMessage);




document.getElementById("removeBtn").addEventListener("click", function () {

    listenerBtn.removeEventListener("click", listenerMessage);

    document.getElementById("triggerOutput").innerText =
        "Event Listener Removed!";
});




document.getElementById("autoAddBtn").addEventListener("click", function () {

    const firstFoodButton =
        document.querySelector("#foodItems button");

    if (firstFoodButton) {
        firstFoodButton.click();

        document.getElementById("triggerOutput").innerText =
            "Button Click Triggered Using .click()";
    }
});




const customBtn = document.getElementById("customBtn");

customBtn.addEventListener("click", function () {

    const customEvent = new CustomEvent("myCustomEvent", {
        detail: {
            message: "Custom Event Successfully Triggered!"
        }
    });

    document.dispatchEvent(customEvent);
});

document.addEventListener("myCustomEvent", function (event) {

    document.getElementById("triggerOutput").innerText =
        event.detail.message;
});




// Alert Box
document.getElementById("alertBtn").addEventListener("click", function () {

    alert("Welcome to Campus Café!");

    document.getElementById("popupOutput").innerText =
        "Alert box displayed";
});


// Confirm Box
document.getElementById("confirmBtn").addEventListener("click", function () {

    const answer = confirm("Do you want to visit our food menu?");

    if (answer) {
        document.getElementById("popupOutput").innerText =
            "You selected OK";
    } else {
        document.getElementById("popupOutput").innerText =
            "You selected Cancel";
    }
});


// Prompt Box
document.getElementById("promptBtn").addEventListener("click", function () {

    const customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {
        document.getElementById("popupOutput").innerText =
            "Hello " + customerName + "!";
    } else {
        document.getElementById("popupOutput").innerText =
            "No name entered";
    }
});




// Add food to cart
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
}


// Display cart items
function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach(function (item, index) {

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>Price: ₹${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Subtotal: ₹${item.price * item.quantity}</p>
            </div>

            <div>
                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button onclick="changeQuantity(${index}, -1)">-</button>

                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;

        cartItems.appendChild(itemElement);
    });

    calculateBill();
}


// Increase or decrease quantity
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}


// Remove item
function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}



// Arrow function for discount
const calculateDiscount = (amount) => amount * 0.10;


// Calculate subtotal, discount, GST and total
function calculateBill() {

    let subtotal = 0;

    cart.forEach(function (item) {
        subtotal += item.price * item.quantity;
    });

    // 10% discount when cart is not empty
    const discount = subtotal > 0
        ? calculateDiscount(subtotal)
        : 0;

    // GST calculated after discount
    const taxableAmount = subtotal - discount;

    const gst = taxableAmount * (gstRate / 100);

    const finalTotal = taxableAmount + gst;

    document.getElementById("totalAmount").innerHTML = `
        <p>Subtotal: ₹${subtotal.toFixed(2)}</p>

        <p>Discount (10%): ₹${discount.toFixed(2)}</p>

        <p>GST (5%): ₹${gst.toFixed(2)}</p>

        <hr>

        <h3>Final Amount: ₹${finalTotal.toFixed(2)}</h3>
    `;

    return finalTotal;
}




document.getElementById("searchInput").addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    const foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(function (card) {

        const foodName = card.innerText.toLowerCase();

        if (foodName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});




document.getElementById("orderBtn").addEventListener("click", function () {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add food items.");
        return;
    }

    const customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter a valid name.");
        return;
    }

    const finalTotal = calculateBill();

    const confirmation = confirm(
        "Hello " + customerName +
        "! Your total bill is ₹" + finalTotal.toFixed(2) +
        ". Do you want to place the order?"
    );

    if (confirmation) {

        alert(
            "Thank you " + customerName +
            "! Your order has been placed successfully."
        );

        cart = [];

        displayCart();

    } else {

        alert("Your order was cancelled.");

    }
});




// DOMContentLoaded
document.addEventListener("DOMContentLoaded", function () {
    console.log("HTML document loaded successfully");
});

// Window Load
window.addEventListener("load", function () {
    console.log("Complete webpage loaded");
});

// Window Resize
window.addEventListener("resize", function () {
    console.log("Window size changed");
});

// Window Scroll
window.addEventListener("scroll", function () {
    console.log("Page scrolling");
});




displayCart();

console.log("Campus Café JavaScript loaded successfully!");
