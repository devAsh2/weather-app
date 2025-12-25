/**
 * Weather App - Main JavaScript File
 * 
 * This application fetches weather data from OpenWeatherMap API and displays
 * current weather conditions and 5-day forecasts for cities worldwide.
 * 
 * Features:
 * - Search weather by city name
 * - Get weather for current location using geolocation
 * - View 5-day weather forecast
 * - Toggle between Celsius and Fahrenheit
 * - Recent cities dropdown (stored in localStorage)
 * - High temperature warning modal (above 40°C)
 * - Dynamic background for rainy weather
 * - Error handling with user-friendly messages
 */

// ========== Configuration ==========
// Replace with your actual OpenWeatherMap API key
// Get your free API key at: https://openweathermap.org/api
const apiKey = "fe11507f8ec29f0c2db38ac5e32ab029";

// ========== Global State ==========
let isCelsius = true; // Default temperature unit (true = Celsius, false = Fahrenheit)
let currentTempC = null; // Store Celsius value for unit conversion
const MAX_RECENT_CITIES = 10; // Maximum number of recent cities to store in localStorage

/**
 * Renders today's weather information in the UI
 * @param {Object} data - Weather data object from OpenWeatherMap API
 * @param {Object} data.main - Main weather data containing temperature
 * @param {string} data.name - City name
 * @param {Array} data.weather - Array of weather condition objects
 */
function renderTodayWeather(data) {
  // Store current temperature in Celsius for unit conversion
  currentTempC = data.main.temp;
  const todayWeatherDiv = document.getElementById("todayWeather");
  
  // Build HTML content for today's weather display
  todayWeatherDiv.innerHTML = ` <h2 class="text-2xl font-bold mb-2">Today's Weather</h2>
   <p class="text-gray-600">City: ${data.name}</p> 
   <p id="temperature" class="text-gray-600">Temperature: ${currentTempC} °C</p> 
   <p class="text-gray-600">Condition: ${data.weather[0].description}</p> 
   <button id="toggleUnit" class="mt-4 bg-purple-500 text-white 
   px-4 py-2 rounded-lg hover:bg-purple-600"> Toggle °C / °F 
   </button> `;

   // Attach event listener to temperature toggle button
   document.getElementById("toggleUnit").addEventListener("click", toggleTemperatureUnit);
   
   // Show warning modal if temperature exceeds 40°C
   if (currentTempC > 40) {
     showTempModal();
   }
   
   // Apply rain background if weather condition is "Rain"
   if (data.weather[0].main === "Rain") {
     document.body.classList.add("rain-background");
   } else {
     document.body.classList.remove("rain-background");
   }
}

/**
 * Shows the high temperature warning modal
 * Triggered when temperature exceeds 40°C
 */
function showTempModal() {
  const modal = document.getElementById("tempModal");
  modal.classList.remove("hidden");
}

/**
 * Hides the high temperature warning modal
 */
function hideTempModal() {
  const modal = document.getElementById("tempModal");
  modal.classList.add("hidden");
}

/**
 * Displays an error message to the user
 * @param {string} message - Error message to display
 */
function showError(message) {
  const errorDiv = document.getElementById("errorMessage");
  const errorText = document.getElementById("errorText");
  errorText.textContent = message;
  errorDiv.classList.remove("hidden");
}

/**
 * Hides the error message
 */
function hideError() {
  const errorDiv = document.getElementById("errorMessage");
  errorDiv.classList.add("hidden");
}

/**
 * Toggles temperature display between Celsius and Fahrenheit
 * Uses the stored Celsius value (currentTempC) for accurate conversion
 */
function toggleTemperatureUnit() {
  const tempElement = document.getElementById("temperature");
  
  if (isCelsius) {
    // Convert Celsius to Fahrenheit: F = (C * 9/5) + 32
    const tempF = (currentTempC * 9/5 + 32).toFixed(1);
    tempElement.textContent = `Temperature: ${tempF} °F`;
    isCelsius = false;
  } else {
    // Display stored Celsius value
    tempElement.textContent = `Temperature: ${currentTempC} °C`;
    isCelsius = true;
  }
}

// ========== Recent Cities & LocalStorage ==========

/**
 * Retrieves the list of recent cities from browser localStorage
 * @returns {Array<string>} Array of city names
 */
function getRecentCities() {
  const stored = localStorage.getItem("recentCities");
  return stored ? JSON.parse(stored) : [];
}

/**
 * Saves a city to the recent cities list in localStorage
 * Removes duplicates and maintains a maximum of MAX_RECENT_CITIES entries
 * @param {string} cityName - Name of the city to save
 */
function saveRecentCity(cityName) {
  let recentCities = getRecentCities();
  
  // Remove city if it already exists (case-insensitive comparison to avoid duplicates)
  recentCities = recentCities.filter(city => city.toLowerCase() !== cityName.toLowerCase());
  
  // Add city to the beginning of the array (most recent first)
  recentCities.unshift(cityName);
  
  // Keep only the most recent MAX_RECENT_CITIES entries
  if (recentCities.length > MAX_RECENT_CITIES) {
    recentCities = recentCities.slice(0, MAX_RECENT_CITIES);
  }
  
  // Save updated list to localStorage
  localStorage.setItem("recentCities", JSON.stringify(recentCities));
  
  // Update the dropdown UI
  updateRecentCitiesDropdown();
}

/**
 * Updates the recent cities dropdown menu with cities from localStorage
 */
function updateRecentCitiesDropdown() {
  const recentCities = getRecentCities();
  const dropdown = document.getElementById("recentCities");
  
  // Clear existing options except the default placeholder
  dropdown.innerHTML = '<option value="">Select a recent city...</option>';
  
  // Add each recent city as a dropdown option
  recentCities.forEach(city => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    dropdown.appendChild(option);
  });
}

// ========== 5-Day Forecast ==========

/**
 * Fetches 5-day weather forecast data for a given city
 * @param {string} city - City name to fetch forecast for
 */
async function fetchForecastByCity(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Check if API returned successful response
    if (data.cod === "200") {
      renderForecast(data.list);
    } else {
      throw new Error(data.message || "Failed to fetch forecast data");
    }
  } catch (error) {
    console.error("Error fetching forecast:", error);
    showError(`Failed to load forecast: ${error.message}`);
  }
}

/**
 * Fetches 5-day weather forecast data using coordinates
 * @param {number} lat - Latitude coordinate
 * @param {number} lon - Longitude coordinate
 */
async function fetchForecastByCoords(lat, lon) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Check if API returned successful response
    if (data.cod === "200") {
      renderForecast(data.list);
    } else {
      throw new Error(data.message || "Failed to fetch forecast data");
    }
  } catch (error) {
    console.error("Error fetching forecast:", error);
    showError(`Failed to load forecast: ${error.message}`);
  }
}

/**
 * Filters forecast list to get one entry per day
 * OpenWeatherMap API returns multiple entries per day (every 3 hours)
 * This function extracts one entry per unique date
 * @param {Array} forecastList - Array of forecast objects from API
 * @returns {Array} Filtered array with one entry per day (max 5 days)
 */
function filterForecastByDay(forecastList) {
  const dailyForecasts = [];
  const seenDates = new Set();
  
  forecastList.forEach(item => {
    // Convert Unix timestamp to Date object
    const date = new Date(item.dt * 1000);
    const dateKey = date.toDateString(); // Get date without time (e.g., "Mon Jan 01 2024")
    
    // If we haven't seen this date yet, add it to the list
    if (!seenDates.has(dateKey)) {
      seenDates.add(dateKey);
      dailyForecasts.push(item);
    }
  });
  
  // Return first 5 days
  return dailyForecasts.slice(0, 5);
}

/**
 * Renders forecast cards in the UI
 * Creates a card for each day showing date, temperature, condition, and weather icon
 * @param {Array} forecastList - Array of forecast objects from API
 */
function renderForecast(forecastList) {
  const filteredForecast = filterForecastByDay(forecastList);
  const forecastDiv = document.getElementById("forecast");
  
  // Clear existing forecast cards
  forecastDiv.innerHTML = "";
  
  // Create a card for each day
  filteredForecast.forEach((item, index) => {
    // Extract date information
    const date = new Date(item.dt * 1000);
    const dayName = date.toLocaleDateString("en-US", { weekday: "short" }); // e.g., "Mon"
    const monthDay = date.toLocaleDateString("en-US", { month: "short", day: "numeric" }); // e.g., "Jan 1"
    
    // Extract weather data
    const temp = item.main.temp;
    const condition = item.weather[0].description;
    const icon = item.weather[0].icon; // Weather icon code from OpenWeatherMap
    
    // Create forecast card element
    const card = document.createElement("div");
    card.className = "bg-white shadow-md rounded-lg p-4 text-center";
    card.innerHTML = `
      <h3 class="font-semibold text-lg mb-2">${dayName}</h3>
      <p class="text-sm text-gray-500 mb-2">${monthDay}</p>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${condition}" class="mx-auto mb-2">
      <p class="text-gray-700 font-medium mb-1">${temp.toFixed(1)} °C</p>
      <p class="text-sm text-gray-600 capitalize">${condition}</p>
    `;
    
    forecastDiv.appendChild(card);
  });
}

/**
 * Fetches current weather data for a given city name
 * Also fetches and displays the 5-day forecast
 * @param {string} city - City name to fetch weather for
 */
async function fetchWeatherByCity(city) {
  try {
    hideError(); // Hide any previous error messages
    
    // Construct API URL with city name, API key, and metric units
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    
    // Check if HTTP request was successful
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();

    // Check if API returned an error response (e.g., city not found)
    if (data.cod && data.cod !== 200) {
      throw new Error(data.message || "City not found");
    }

    // Update today's weather section with fetched data
    renderTodayWeather(data);
    
    // Save city to recent cities list
    saveRecentCity(data.name);
    
    // Fetch and render 5-day forecast for the same city
    await fetchForecastByCity(city);

    console.log("Weather by city:", data);
  } catch (error) {
    console.error("Error fetching city weather:", error);
    showError(`Failed to load weather: ${error.message}`);
  }
}

/**
 * Fetches current weather data using geographic coordinates
 * Also fetches and displays the 5-day forecast
 * @param {number} lat - Latitude coordinate
 * @param {number} lon - Longitude coordinate
 */
async function fetchWeatherByCoords(lat, lon) {
  try {
    hideError(); // Hide any previous error messages
    
    // Construct API URL with coordinates, API key, and metric units
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    
    // Check if HTTP request was successful
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();

    // Check if API returned an error response
    if (data.cod && data.cod !== 200) {
      throw new Error(data.message || "Failed to fetch weather data");
    }

    // Update today's weather section with fetched data
    renderTodayWeather(data);
    
    // Save city to recent cities list
    saveRecentCity(data.name);
    
    // Fetch and render 5-day forecast for the same location
    await fetchForecastByCoords(lat, lon);

    console.log("Weather by coordinates:", data);
  } catch (error) {
    console.error("Error fetching location weather:", error);
    showError(`Failed to load weather: ${error.message}`);
  }
}

// ========== Event Listeners ==========

/**
 * Search button click handler
 * Fetches weather data for the city entered in the input field
 */
document.getElementById("search_btn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if (city) {
    fetchWeatherByCity(city);
  } else {
    console.warn("Please enter a city name.");
  }
});

/**
 * Current Location button click handler
 * Uses browser geolocation API to get user's coordinates
 * Then fetches weather data for that location
 */
document.getElementById("current_location").addEventListener("click", () => {
  // Check if geolocation is supported by the browser
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        // Success: Extract coordinates and fetch weather
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        fetchWeatherByCoords(lat, lon);
      },
      (error) => {
        // Error: Show error message to user
        console.error("Error getting location:", error);
        showError(`Failed to get your location: ${error.message}`);
      }
    );
  } else {
    // Geolocation not supported
    showError("Geolocation is not supported by this browser.");
  }
});

/**
 * Recent Cities dropdown change handler
 * Fetches weather data when a city is selected from the dropdown
 */
document.getElementById("recentCities").addEventListener("change", (e) => {
  const selectedCity = e.target.value;
  if (selectedCity) {
    fetchWeatherByCity(selectedCity);
    // Reset dropdown to default placeholder after selection
    e.target.value = "";
  }
});

// ========== Initialization ==========

/**
 * Initialize the application on page load
 * Loads recent cities from localStorage into the dropdown
 */
updateRecentCitiesDropdown();

/**
 * Modal close button handler
 * Hides the high temperature warning modal
 */
document.getElementById("closeModal").addEventListener("click", hideTempModal);

/**
 * Error message close button handler
 * Hides the error message notification
 */
document.getElementById("closeError").addEventListener("click", hideError);
