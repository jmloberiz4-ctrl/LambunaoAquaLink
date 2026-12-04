const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const stationCards = document.querySelectorAll(".station-card");
const noResults = document.getElementById("noResults");
const resultCount = document.getElementById("resultCount");

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

function searchStations() {
    const searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    stationCards.forEach(function(card) {
        const stationName = card.dataset.name.toLowerCase();

        if (stationName.includes(searchText)) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    resultCount.textContent = visibleCount + " water station(s) found.";

    if (visibleCount === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
}

searchButton.addEventListener("click", searchStations);

searchInput.addEventListener("input", searchStations);

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("show");
});

const urlParameters = new URLSearchParams(window.location.search);
const stationSearch = urlParameters.get("q");

if (stationSearch) {
    searchInput.value = stationSearch;
}

searchStations();