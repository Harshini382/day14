/* VOYAGER - JAVASCRIPT*/
/* 1. THEME TOGGLE*/

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("voyager-theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);

updateThemeIcon();


function updateThemeIcon() {

    if (document.documentElement.getAttribute("data-theme") === "dark") {

        themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';

        themeToggle.setAttribute("aria-label", "Switch to light theme");

    } else {

        themeToggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';

        themeToggle.setAttribute("aria-label", "Switch to dark theme");

    }

}


themeToggle.addEventListener("click", function () {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);

    localStorage.setItem("voyager-theme", newTheme);

    updateThemeIcon();

});



/* 2. COUNTRIES API */

const destinationContainer =
    document.getElementById("destinationContainer");

const loadingSpinner =
    document.getElementById("loadingSpinner");

const errorMessage =
    document.getElementById("errorMessage");

const searchInput =
    document.getElementById("searchInput");

const noResults =
    document.getElementById("noResults");

const retryButton =
    document.getElementById("retryButton");

let allDestinations = [];


// Fetch country information

async function fetchDestinations() {

    loadingSpinner.classList.remove("d-none");
    errorMessage.classList.add("d-none");
    destinationContainer.innerHTML = "";

    try {

        const response = await fetch(
            "https://countriesnow.space/api/v0.1/countries/positions"
        );

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const result = await response.json();

        if (!Array.isArray(result.data)) {
            throw new Error("Invalid API response");
        }

        // Select 8 countries and sort alphabetically

        allDestinations = result.data
            .filter(country => country.name)
            .sort((a, b) => a.name.localeCompare(b.name))
            .slice(0, 8);

        displayDestinations(allDestinations);

    } catch (error) {

        console.error("API Error:", error);

        errorMessage.classList.remove("d-none");

    } finally {

        loadingSpinner.classList.add("d-none");

    }

}


/* 3. DISPLAY DESTINATION CARDS */

function displayDestinations(destinations) {

    destinationContainer.innerHTML = "";

    noResults.classList.add("d-none");

    if (destinations.length === 0) {

        noResults.classList.remove("d-none");
        return;

    }

    destinations.forEach(country => {

        const name = country.name || "Unknown country";

        const countryCode = country.iso2 || "N/A";

        const countryCode3 = country.iso3 || "N/A";

        const coordinates =
            country.lat != null && country.long != null
                ? `${country.lat}, ${country.long}`
                : "Not available";

        const card = document.createElement("div");

        card.className = "col-12 col-md-6 col-xl-3";

        const article = document.createElement("article");

        article.className = "destination-card";

        // Country flag

        const image = document.createElement("img");

        image.className = "destination-flag";

        if (country.iso2) {

            image.src =
                `https://flagcdn.com/w320/${country.iso2.toLowerCase()}.png`;

            image.alt = name + " flag";

        } else {

            image.alt = "Flag unavailable";

        }

        image.loading = "lazy";

        image.onerror = function () {
            this.style.display = "none";
        };

        // Card information

        const info = document.createElement("div");

        info.className = "destination-info";

        const title = document.createElement("h4");

        title.textContent = name;

        const codeDetail = document.createElement("p");

        codeDetail.className = "destination-detail";

        codeDetail.innerHTML =
            '<i class="bi bi-globe"></i>';

        codeDetail.append(
            document.createTextNode(" Country code: " + countryCode)
        );

        const positionDetail = document.createElement("p");

        positionDetail.className = "destination-detail";

        positionDetail.innerHTML =
            '<i class="bi bi-geo-alt"></i>';

        positionDetail.append(
            document.createTextNode(" Coordinates: " + coordinates)
        );

        const regionBadge = document.createElement("span");

        regionBadge.className = "destination-region";

        regionBadge.textContent = countryCode3;

        info.append(
            title,
            codeDetail,
            positionDetail,
            regionBadge
        );

        article.append(image, info);

        card.appendChild(article);

        destinationContainer.appendChild(card);

    });

}


/* 4. SEARCH DESTINATIONS */

searchInput.addEventListener("input", function () {

    const searchValue =
        searchInput.value.trim().toLowerCase();

    const filteredDestinations = allDestinations.filter(country => {

        const name = (country.name || "").toLowerCase();

        const iso2 = (country.iso2 || "").toLowerCase();

        const iso3 = (country.iso3 || "").toLowerCase();

        return (
            name.includes(searchValue) ||
            iso2.includes(searchValue) ||
            iso3.includes(searchValue)
        );

    });

    displayDestinations(filteredDestinations);

});


/* 5. RETRY API REQUEST */

retryButton.addEventListener("click", function () {

    fetchDestinations();

});



/* 6. CONTACT FORM VALIDATION */

const contactForm = document.getElementById("contactForm");

const successMessage = document.getElementById("successMessage");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get form elements
    const fullName = document.getElementById("fullName");

    const email = document.getElementById("email");

    const subject = document.getElementById("subject");

    const message = document.getElementById("message");

    // Name validation
    fullName.setCustomValidity(
        fullName.value.trim().length >= 2
            ? ""
            : "Please enter at least 2 characters."
    );

    // Subject validation
    subject.setCustomValidity(
        subject.value.trim().length > 0
            ? ""
            : "Please enter a subject."
    );

    // Message validation
    message.setCustomValidity(
        message.value.trim().length >= 10
            ? ""
            : "Please enter at least 10 characters."
    );

    // Email validation
    email.setCustomValidity(
        email.value.trim() !== ""
            ? ""
            : "Please enter an email address."
    );

    // Check validity
    if (!contactForm.checkValidity()) {

        event.stopPropagation();

        contactForm.classList.add("was-validated");

        successMessage.classList.add("d-none");

        return;

    }

    // Show success message
    successMessage.classList.remove("d-none");

    // Reset form
    contactForm.reset();

    contactForm.classList.remove("was-validated");

    // Clear custom validation messages
    fullName.setCustomValidity("");
    subject.setCustomValidity("");
    message.setCustomValidity("");
    email.setCustomValidity("");

});


/* 7. BACK TO TOP BUTTON */

const backToTop = document.getElementById("backToTop");


window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* 8. DYNAMIC COPYRIGHT YEAR */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/*9. START THE WEBSITE */

fetchDestinations();


/* END OF VOYAGER JAVASCRIPT */
