const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");

function getCart() {
    return JSON.parse(localStorage.getItem("aquaCart")) || [];
}

function displayCheckout() {
    const cart = getCart();

    checkoutItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty.</p>";
        checkoutTotal.textContent = "₱0.00";
        document.getElementById("placeOrderButton").disabled = true;
        return;
    }

    cart.forEach(function(item) {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        checkoutItems.innerHTML += `
            <div class="checkout-item">
                <h3>${item.name}</h3>
                <p>Station: ${item.station}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Subtotal: ₱${subtotal.toFixed(2)}</p>
            </div>
        `;
    });

    checkoutTotal.textContent = "₱" + total.toFixed(2);
}

checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });

    const order = {
        orderNumber: "AQ" + Date.now(),
        customerName: document.getElementById("customerName").value,
        contact: document.getElementById("contact").value,
        address: document.getElementById("address").value,
        orderType: document.getElementById("orderType").value,
        paymentMethod: document.getElementById("paymentMethod").value,
        notes: document.getElementById("notes").value,
        items: cart,
        total: total,
        status: "Order Received",
        date: new Date().toLocaleString()
    };

    let orders = JSON.parse(localStorage.getItem("aquaOrders")) || [];

    orders.push(order);

    localStorage.setItem("aquaOrders", JSON.stringify(orders));

    localStorage.setItem("latestOrder", JSON.stringify(order));

    localStorage.removeItem("aquaCart");

    alert("Order placed successfully!");

    window.location.href = "orders.html";
});

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("show");
});

displayCheckout();