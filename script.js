// ===============================
// 1. PROMO MESSAGE USING TIMER
// ===============================

const promoMessages = [
    "🌴 Get 20% OFF on your next Bali trip!",
    "✈️ Book your dream vacation today!",
    "🏔️ Explore the Swiss Alps with special offers!",
    "🌊 Enjoy amazing Goa holiday packages!"
];

let promoIndex = 0;

const promoMessage = document.getElementById("promoMessage");

// Initial promo message
promoMessage.textContent = promoMessages[promoIndex];

// setInterval changes message every 4 seconds
setInterval(function () {
    promoIndex = (promoIndex + 1) % promoMessages.length;
    promoMessage.textContent = promoMessages[promoIndex];
}, 4000);

// setTimeout displays a welcome message after 2 seconds
setTimeout(function () {
    alert("Welcome to TripVista! Your next adventure awaits 🌍");
}, 2000);


// ===============================
// 2. CALLBACK FUNCTION
// ===============================

function showCallbackMessage(message, callback) {
    console.log(message);

    // Callback function executes after message
    callback();
}

function callbackCompleted() {
    console.log("Callback executed successfully!");
}

// Calling the callback
showCallbackMessage("Travel data is ready.", callbackCompleted);


// ===============================
// 3. FETCH DATA FROM JSON
// ===============================

const destinationContainer =
    document.getElementById("destinationContainer");

const loadingMessage =
    document.getElementById("loadingMessage");

const errorMessage =
    document.getElementById("errorMessage");

const filterSelect =
    document.getElementById("destinationFilter");

let destinations = [];


// Function to load destinations
async function loadDestinations() {

    loadingMessage.style.display = "block";
    loadingMessage.textContent = "Loading destinations...";
    errorMessage.textContent = "";
    destinationContainer.innerHTML = "";

    try {
        // Fetch JSON file
        const response = await fetch("destinations.json");

        // Check response
        if (!response.ok) {
            throw new Error("Unable to load destination data.");
        }

        // Convert response to JSON
        destinations = await response.json();

        loadingMessage.style.display = "none";

        // Display destination cards
        displayDestinations(destinations);

        // Callback demonstration
        showCallbackMessage(
            "Destinations loaded successfully!",
            function () {
                console.log("Callback: Destination display completed.");
            }
        );

    } catch (error) {

        loadingMessage.style.display = "none";

        errorMessage.textContent =
            "⚠️ Error loading destinations. Please try again.";

        console.error("Fetch Error:", error);
    }
}


// ===============================
// 4. DISPLAY DESTINATION CARDS
// ===============================

function displayDestinations(data) {

    destinationContainer.innerHTML = "";

    if (data.length === 0) {
        destinationContainer.innerHTML =
            "<p>No destinations found.</p>";
        return;
    }

    data.forEach(function (destination) {

        const card = document.createElement("div");

        card.className = "destination-card";

        card.innerHTML = `
            <img src="${destination.image}"
                 alt="${destination.name}"
                 onerror="this.src='https://placehold.co/600x400?text=Destination'">

            <div class="card-content">

                <h3>${destination.name}</h3>

                <p class="country">
                    📍 ${destination.country}
                </p>

                <p class="description">
                    ${destination.description}
                </p>

                <div class="card-info">
                    <span>🕒 ${destination.duration}</span>
                    <span class="price">
                        ₹${destination.price.toLocaleString("en-IN")}
                    </span>
                </div>

                <button class="book-btn"
                    onclick="bookDestination('${destination.name}')">
                    Explore Package
                </button>

            </div>
        `;

        destinationContainer.appendChild(card);
    });
}


// ===============================
// 5. DESTINATION FILTER
// ===============================

filterSelect.addEventListener("change", function () {

    const selectedRegion = filterSelect.value;

    if (selectedRegion === "all") {
        displayDestinations(destinations);
    } else {
        const filteredDestinations = destinations.filter(function (destination) {
            return destination.region === selectedRegion;
        });

        displayDestinations(filteredDestinations);
    }
});


// ===============================
// 6. REFRESH BUTTON
// ===============================

document.getElementById("refreshBtn").addEventListener("click", function () {
    loadDestinations();
});


// ===============================
// 7. BOOKING BUTTON CALLBACK
// ===============================

function bookDestination(name) {

    alert("You selected " + name + "! Happy travelling ✈️");

    console.log("Selected destination:", name);
}


// ===============================
// 8. LOCAL STORAGE - THEME
// ===============================

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "🌙";
}

// Toggle theme
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }
});


// ===============================
// 9. LOCAL STORAGE - PREFERENCES
// ===============================

const preferenceSelect =
    document.getElementById("preferenceSelect");

const savePreferenceButton =
    document.getElementById("savePreference");

const preferenceMessage =
    document.getElementById("preferenceMessage");

// Load previously saved preference
const savedPreference = localStorage.getItem("favouriteDestination");

if (savedPreference) {
    preferenceSelect.value = savedPreference;

    preferenceMessage.textContent =
        "Your favourite destination is " + savedPreference + ".";
}

// Save preference
savePreferenceButton.addEventListener("click", function () {

    const selectedDestination = preferenceSelect.value;

    if (selectedDestination === "") {
        preferenceMessage.textContent =
            "Please select a destination first.";
        return;
    }

    localStorage.setItem(
        "favouriteDestination",
        selectedDestination
    );

    preferenceMessage.textContent =
        "✅ Preference saved: " + selectedDestination;
});


// ===============================
// 10. SESSION STORAGE
// ===============================

const sessionMessage =
    document.getElementById("sessionMessage");

// Store session information
if (!sessionStorage.getItem("tripVistaSession")) {

    sessionStorage.setItem("tripVistaSession", "active");

    sessionMessage.textContent =
        "Welcome! Your travel session has started.";

} else {

    sessionMessage.textContent =
        "Welcome back! Your session is still active.";
}


// ===============================
// 11. LOAD DATA ON PAGE START
// ===============================

loadDestinations();