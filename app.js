// SECTION ONE
// Local mock weather database matching requirements
const MOCK_DB = [
    { location: "New York", temp: 22, condition: "Cloudy", forecast: [22, 21, 23, 20, 19] },
    { location: "London", temp: 15, condition: "Rainy", forecast: [15, 14, 16, 13, 12] },
    { location: "Tokyo", temp: 26, condition: "Sunny", forecast: [26, 27, 28, 25, 26] },
    { location: "Paris", temp: 19, condition: "Windy", forecast: [19, 18, 17, 19, 20] }
];

// Document Object Model (DOM) Element References
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherDisplay = document.getElementById('weather-display');
const errorDisplay = document.getElementById('error-display');

// SECTION TWO
// Click listener triggered upon search initiation
searchBtn.addEventListener('click', () => {
    executeSearchPipeline();
});

// Keypress listener allowing the 'Enter' key to trigger the search too
cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        executeSearchPipeline();
    }
});

function executeSearchPipeline() {
    const cityValue = cityInput.value.trim();
    if (cityValue) {
        handleSearch(cityValue);
    }
}

// SECTION THREE
function handleSearch(location) {
    try {
        // Reset view states by hiding sections before parsing new entries
        weatherDisplay.classList.add('hidden');
        errorDisplay.classList.add('hidden');

        // Locate mock city parameters. Throws exception if match is missing
        const data = MOCK_DB.find(item => item.location.toLowerCase() === location.toLowerCase());
        
        if (!data) {
            // Stretch Challenge Requirement: Throwing a handled exception
            throw new Error(`We don't have weather data for "${location}". Try London, Tokyo, Paris, or New York.`);
        }

        // Apply textual variables to core interface nodes
        document.getElementById('city-name').innerText = data.location;
        document.getElementById('current-condition').innerText = data.condition;
        const mainTempFahrenheit = Math.round(data.temp * 1.8 + 32);
        document.getElementById('current-temp').innerText = mainTempFahrenheit;

// SECTION FOUR
        // Native Array ES6 Requirement: .map() conversion & .filter() logic
        const fahrenheitForecast = data.forecast.map(temp => Math.round(temp * 1.8 + 32));
        const warmDays = fahrenheitForecast.filter(temp => temp > 60);

        // Clear existing forecast element items inside UI layout wrapper
        const forecastList = document.getElementById('forecast-list');
        forecastList.innerHTML = ''; 
        
        // Populate forecast block components via looping structures
        fahrenheitForecast.forEach((temp, index) => {
            forecastList.innerHTML += `
                <div class="forecast-item">
                    <span>Day ${index + 1}</span>
                    <span class="day-temp">${temp}°</span>
                </div>
            `;
        });

        // Set warm weather status output calculated from ES6 .filter Array
        document.getElementById('warm-days-msg').innerText = `☀️ ${warmDays.length} days are estimated above 60°F this week!`;
        
        // Remove .hidden utility tag to expose layout view metrics
        weatherDisplay.classList.remove('hidden');
// SECTION FIVE
    } catch (error) {
        // Exception catch block maps the generated message error directly into display box
        document.getElementById('error-message').innerText = error.message;
        errorDisplay.classList.remove('hidden');
    }
}

/**
 * Requirement: Recursion
 * Recursively prints out an error message letter by letter to create a typewriter animation.
 */
function typewriteError(text, element, index = 0) {
    if (index === 0) {
        element.textContent = ''; // Clear text safely at the start
    }
    
    if (index < text.length) {
        // Just inject the literal character directly, even if it's a normal space
        element.textContent += text.charAt(index);
        
        // RECURSIVE CALL
        setTimeout(() => {
            typewriteError(text, element, index + 1);
        }, 30);
    }
}