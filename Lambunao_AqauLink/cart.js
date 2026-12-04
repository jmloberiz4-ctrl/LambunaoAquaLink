const cartItems = document.getElementById("cartItems");
const totalItems = document.getElementById("totalItems");
const totalAmount = document.getElementById("totalAmount");

function getCart() {
    return JSON.parse(localStorage.getItem("aquaCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("aquaCart", JSON.stringify(cart));
}

function displayCart() {
    const cart = getCart();

    cartItems.innerHTML = "";

    let itemCount = 0;
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty.</h3>
                <p>Explore our water stations to select products.</p>
                <a href="stations.html">Browse Water Stations</a>
            </div>
        `;

        totalItems.textContent = "0";
        totalAmount.textContent = "₱0.00";
        return;
    }

    cart.forEach(function(item, index) {
        const subtotal = item.price * item.quantity;

        itemCount += item.quantity;
        total += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p>Station: ${item.station}</p>
                    <p>Price: ₱${item.price.toFixed(2)}</p>
                    <p>Subtotal: ₱${subtotal.toFixed(2)}</p>
                </div>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <strong>${item.quantity}</strong>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

                <button class="remove-button"
                    onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    totalItems.textContent = itemCount;
    totalAmount.textContent = "₱" + total.toFixed(2);
}

function changeQuantity(index, amount) {
    let cart = getCart();

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    displayCart();
}

function removeItem(index) {
    let cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);
    displayCart();
}

document.getElementById("checkoutButton").addEventListener("click", function() {
    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        window.location.href = "checkout.html";
    }
});

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("show");
});

displayCart();