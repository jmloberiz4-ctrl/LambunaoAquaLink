const stations = {
    "lambu-pure": {
        name: "Lambu-Pure Water Refilling Station",
        location: "Lambunao, Iloilo",
        image: "images/lambu-pure.jpg",
        description: "Explore the listing for Lambu-Pure Water Refilling Station."
    },

    "tinagong-dagat": {
        name: "Tinagong Dagat Purified Water",
        location: "Poblacion Ilawod, Lambunao",
        image: "images/tinagong-dagat.jpg",
        description: "Explore the listing for Tinagong Dagat Purified Water."
    },

    "seepage-drop": {
        name: "Seepage Drop Water Refilling Station",
        location: "Lambunao, Iloilo",
        image: "images/seepage-drop.jpg",
        description: "Explore the listing for Seepage Drop Water Refilling Station."
    },

    "vincezaint-aquaflow": {
        name: "Vincezaint-Aquaflow Water Refilling Station",
        location: "Zone 1, Barangay Pughanan, Lambunao",
        image: "images/vincezaint-aquaflow.jpg",
        description: "Explore the listing for Vincezaint-Aquaflow Water Refilling Station."
    },

    "aqua-sure": {
        name: "Aqua Sure Water Station",
        location: "Lambunao-Pototan Road",
        image: "images/aqua-sure.jpg",
        description: "Explore the listing for Aqua Sure Water Station."
    },

    "a-and-n": {
        name: "A&N Water Refilling Station",
        location: "Lambunao, Iloilo",
        image: "images/a-and-n.jpg",
        description: "Explore the listing for A&N Water Refilling Station."
    }
};

const parameters = new URLSearchParams(window.location.search);
const stationId = parameters.get("station");

const selectedStation = stations[stationId];

if (selectedStation) {
    document.getElementById("stationName").textContent =
        selectedStation.name;

    document.getElementById("stationLocation").textContent =
        "📍 " + selectedStation.location;

    document.getElementById("stationImage").src =
        selectedStation.image;

    document.getElementById("stationDescription").textContent =
        selectedStation.description;

} else {
    document.getElementById("stationName").textContent =
        "Water Station Not Found";

    document.getElementById("stationDescription").textContent =
        "Please return to the directory and select a station.";

    document.getElementById("stationLocation").textContent =
        "No station selected.";
}

function addToCart(productName, price) {
    if (!selectedStation) {
        alert("Please select a valid water station.");
        return;
    }

    let cart = JSON.parse(localStorage.getItem("aquaCart")) || [];

    let found = false;

    for (let i = 0; i < cart.length; i++) {
        if (
            cart[i].name === productName &&
            cart[i].station === selectedStation.name
        ) {
            cart[i].quantity++;
            found = true;
        }
    }

    if (!found) {
        cart.push({
            name: productName,
            price: price,
            quantity: 1,
            station: selectedStation.name
        });
    }

    localStorage.setItem("aquaCart", JSON.stringify(cart));

    document.getElementById("message").textContent =
        productName + " added to your cart!";
}

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("show");
});