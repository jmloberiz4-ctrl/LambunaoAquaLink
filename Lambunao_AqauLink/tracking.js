const orderNumberInput = document.getElementById("orderNumber");
const trackingResult = document.getElementById("trackingResult");

function trackOrder() {
    const orderNumber = orderNumberInput.value.trim();

    const orders = JSON.parse(localStorage.getItem("aquaOrders")) || [];

    const order = orders.find(function(item) {
        return item.orderNumber.toLowerCase() ===
            orderNumber.toLowerCase();
    });

    trackingResult.innerHTML = "";

    if (orderNumber === "") {
        trackingResult.textContent = "Please enter an order number.";
        return;
    }

    if (!order) {
        trackingResult.textContent = "Order not found. Please check your order number.";
        return;
    }

    const card = document.createElement("div");
    card.className = "result-card";

    const heading = document.createElement("h2");
    heading.textContent = "Order Information";

    const number = document.createElement("p");
    number.textContent = "Order Number: " + order.orderNumber;

    const customer = document.createElement("p");
    customer.textContent = "Customer: " + order.customerName;

    const date = document.createElement("p");
    date.textContent = "Date: " + order.date;

    const total = document.createElement("p");
    total.textContent = "Total: ₱" + order.total.toFixed(2);

    const status = document.createElement("span");
    status.className = "current-status";
    status.textContent = "Status: " + order.status;

    card.appendChild(heading);
    card.appendChild(number);
    card.appendChild(customer);
    card.appendChild(date);
    card.appendChild(total);
    card.appendChild(status);

    trackingResult.appendChild(card);
}

document.getElementById("trackButton").addEventListener("click", trackOrder);

orderNumberInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        trackOrder();
    }
});

const parameters = new URLSearchParams(window.location.search);
const selectedOrder = parameters.get("order");

if (selectedOrder) {
    orderNumberInput.value = selectedOrder;
    trackOrder();
}

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("show");
});