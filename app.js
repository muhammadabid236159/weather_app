

const search_btn = document.getElementById("searchBtn");
const city_input = document.getElementById("cityInput");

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

const loader = document.getElementById("loader");
const error = document.getElementById("error");



const apiKey = "e44e52f4788b3b2f65d09ee4db41b72b";



search_btn.addEventListener("click", () => {

    const city = city_input.value.trim();

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    getWeather(city);

});



city_input.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        search_btn.click();

    }

});


async function getWeather(city) {

    loader.classList.remove("d-none");
    weatherBox.classList.add("d-none");
    error.classList.add("d-none");

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City Not Found");
        }

        const data = await response.json();

        console.log(data);

        temperature.innerText = `${Math.round(data.main.temp)}°C`;
        cityName.innerText = data.name;
        description.innerText = data.weather[0].description;

        feelsLike.innerText = `${Math.round(data.main.feels_like)}°C`;
        humidity.innerText = `${data.main.humidity}%`;
        wind.innerText = `${data.wind.speed} m/s`;
        pressure.innerText = `${data.main.pressure} hPa`;
        visibility.innerText = `${data.visibility / 1000} km`;
        country.innerText = data.sys.country;

        weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        weatherBox.classList.remove("d-none");

    } catch (err) {

        error.innerText = err.message;
        error.classList.remove("d-none");

    } finally {

        loader.classList.add("d-none");

    }

}