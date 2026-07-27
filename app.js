/**
 * 🌦️ Weather App
 * Fetches and displays real-time weather data using OpenWeatherMap API
 * Author: Muhammad Abid
 */

// ==================== DOM Elements ====================
const search_btn = document.getElementById("searchBtn");
const city_input = document.getElementById("cityInput");

// Weather Display Elements
const temperature = document.getElementById("temperature");
const cityName = document.getElementById("cityName");
const description = document.getElementById("description");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const country = document.getElementById("country");
const weatherIcon = document.getElementById("weatherIcon");
const weatherBox = document.getElementById("weatherBox");

// Status Elements
const loader = document.getElementById("loader");
const error = document.getElementById("error");

// ==================== API Configuration ====================
/**
 * OpenWeatherMap API Key
 * Get your free API key at: https://openweathermap.org/api
 * For production, use environment variables
 */
const apiKey = "e44e52f4788b3b2f65d09ee4db41b72b";

// ==================== Event Listeners ====================
/**
 * Search button click handler
 */
search_btn.addEventListener("click", () => {
    const city = city_input.value.trim();

    if (city === "") {
        error.innerText = "Please enter a city name";
        error.classList.remove("d-none");
        return;
    }

    getWeather(city);
});

/**
 * Allow Enter key to trigger search
 */
city_input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        search_btn.click();
    }
});

// ==================== Main Function ====================
/**
 * Fetch weather data from OpenWeatherMap API
 * @param {string} city - City name to search for
 */
async function getWeather(city) {
    // Show loader, hide results
    loader.classList.remove("d-none");
    weatherBox.classList.add("d-none");
    error.classList.add("d-none");

    try {
        // Check internet connection
        if (!navigator.onLine) {
            throw new Error("❌ No internet connection. Please check your connection.");
        }

        // Fetch weather data
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        // Handle API errors
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`❌ City "${city}" not found. Please check spelling.`);
            } else if (response.status === 401) {
                throw new Error("❌ API key error. Please check configuration.");
            } else {
                throw new Error(`❌ Weather service error: ${response.status}`);
            }
        }

        const data = await response.json();
        console.log("Weather data received:", data);

        // ==================== Update UI ====================
        // Temperature & Description
        temperature.innerText = `${Math.round(data.main.temp)}°C`;
        cityName.innerText = `${data.name}`;
        description.innerText = data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1);

        // Weather Details
        feelsLike.innerText = `${Math.round(data.main.feels_like)}°C`;
        humidity.innerText = `${data.main.humidity}%`;
        
        // Convert wind speed from m/s to km/h (1 m/s = 3.6 km/h)
        const windKmh = (data.wind.speed * 3.6).toFixed(1);
        wind.innerText = `${windKmh} km/h`;
        
        pressure.innerText = `${data.main.pressure} hPa`;
        visibility.innerText = `${(data.visibility / 1000).toFixed(1)} km`;
        country.innerText = data.sys.country;

        // Weather Icon from API
        weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        weatherIcon.alt = data.weather[0].main;

        // Show results
        weatherBox.classList.remove("d-none");

    } catch (err) {
        // Handle and display errors
        console.error("Weather fetch error:", err);
        error.innerText = err.message;
        error.classList.remove("d-none");

    } finally {
        // Always hide loader
        loader.classList.add("d-none");
    }
}
