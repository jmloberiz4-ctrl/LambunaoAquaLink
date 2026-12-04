const ordersContainer = document.getElementById("ordersContainer");

function displayOrders() {
    const orders = JSON.parse(localStorage.getItem("aquaOrders")) || [];

    ordersContainer.innerHTML = "";

    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="empty-orders">
                <h2>No Orders Yet</h2>
                <p>You have not placed any orders.</p>
                <a href="stations.html">Browse Water Stations</a>
            </div>
        `;
        return;
    }

    for (let i = orders.length - 1; i >= 0; i--) {
        const order = orders[i];

        const card = document.createElement("div");
        card.className = "order-card";

        const top = document.createElement("div");
        top.className = "order-top";

        const title = document.createElement("h3");
        title.textContent = "Order #" + order.orderNumber;

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = order.status;

        top.appendChild(title);
        top.appendChild(status);

        const customer = document.createElement("p");
        customer.textContent = "Customer: " + order.customerName;

        const date = document.createElement("p");
        date.textContent = "Date: " + order.date;

        const total = document.createElement("p");
        total.textContent = "Total: ₱" + order.total.toFixed(2);

        const type = document.createElement("p");
        type.textContent = "Order Type: " + order.orderType;

        const actions = document.createElement("div");
        actions.className = "order-actions";

        const track = document.createElement("a");
        track.className = "track-button";
        track.href = "tracking.html?order=" +
            encodeURIComponent(order.orderNumber);
        track.textContent = "Track Order";

        const details = document.createElement("button");
        details.className = "details-button";
        details.textContent = "View Items";

        details.addEventListener("click", function() {
            let itemText = "";

            order.items.forEach(function(item) {
                itemText += item.name + " x " +
                    item.quantity + "\n";
            });

            alert("Order Items:\n" + itemText);
        });

        actions.appendChild(track);
        actions.appendChild(details);

        card.appendChild(top);
        card.appendChild(customer);
        card.appendChild(date);
        card.appendChild(type);
        card.appendChild(total);
        card.appendChild(actions);

        ordersContainer.appendChild(card);
    }
}

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("show");
});

displayOrders();