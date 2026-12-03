// ---------- Step 1: Put your API key here ----------
// Get a free key from https://openweathermap.org/api
const apiKey = "91dd897f666bcc06bc85ea578d87ee38";

// ---------- Step 2: Get the HTML elements ----------
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const spinner = document.getElementById("spinner");
const errorMessage = document.getElementById("errorMessage");
const weatherResult = document.getElementById("weatherResult");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const forecast = document.getElementById("forecast");

// ---------- Step 3: Main function that gets the weather ----------
async function getWeather(city) {
  // show spinner, hide old results and errors
  spinner.classList.remove("hidden");
  errorMessage.classList.add("hidden");
  weatherResult.classList.add("hidden");

  try {
    // URLs for the two API calls (units=metric gives us Celsius)
    const currentUrl =
      "https://api.openweathermap.org/data/2.5/weather?q=" +
      city +
      "&units=metric&appid=" +
      apiKey;
    const forecastUrl =
      "https://api.openweathermap.org/data/2.5/forecast?q=" +
      city +
      "&units=metric&appid=" +
      apiKey;

    // Ask the API for the current weather
    const currentResponse = await fetch(currentUrl);

    // If the city was not found, show a friendly error
    if (currentResponse.status === 404) {
      throw new Error(
        "City not found. Please check the spelling and try again.",
      );
    }
    if (currentResponse.status === 401) {
      throw new Error(
        "Invalid API key. Check your key in script.js (new keys can take a while to activate).",
      );
    }
    if (!currentResponse.ok) {
      throw new Error("Something went wrong. Please try again.");
    }

    const currentData = await currentResponse.json();

    // Ask the API for the forecast
    const forecastResponse = await fetch(forecastUrl);
    const forecastData = await forecastResponse.json();

    // Show everything on the page
    showCurrentWeather(currentData);
    showForecast(forecastData);
    changeBackground(currentData);

    weatherResult.classList.remove("hidden");
  } catch (error) {
    // This runs if something fails (bad city, no internet, etc.)
    if (error.message === "Failed to fetch") {
      errorMessage.textContent =
        "Network error. Please check your internet connection.";
    } else {
      errorMessage.textContent = error.message;
    }
    errorMessage.classList.remove("hidden");
  }

  // hide spinner when we are done (success or error)
  spinner.classList.add("hidden");
}

// ---------- Step 4: Show the current weather ----------
function showCurrentWeather(data) {
  cityName.textContent = data.name + ", " + data.sys.country;
  temperature.textContent = Math.round(data.main.temp) + "°C";
  description.textContent = data.weather[0].description;
  humidity.textContent = data.main.humidity + "%";
  wind.textContent = data.wind.speed + " m/s";
  pressure.textContent = data.main.pressure + " hPa";

  // the icon code looks like "10d" (d = day, n = night)
  const iconCode = data.weather[0].icon;
  weatherIcon.src = "https://openweathermap.org/img/wn/" + iconCode + "@2x.png";
}

// ---------- Step 5: Show the 5-day forecast ----------
function showForecast(data) {
  // The API gives weather every 3 hours (40 items).
  // We only keep the one at 12:00 for each day -> 5 items.
  const dailyList = data.list.filter(function (item) {
    return item.dt_txt.includes("12:00:00");
  });

  // Turn each day into HTML using map()
  const cards = dailyList.map(function (day) {
    const date = new Date(day.dt * 1000);
    const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
    const icon = day.weather[0].icon;
    const temp = Math.round(day.main.temp);

    return `
      <div class="forecast-card">
        <p>${dayName}</p>
        <img src="https://openweathermap.org/img/wn/${icon}.png" alt="icon">
        <p><strong>${temp}°C</strong></p>
      </div>
    `;
  });

  // join() puts all the cards together into one string
  forecast.innerHTML = cards.join("");
}

// ---------- Step 6: Change the background ----------
function changeBackground(data) {
  const weather = data.weather[0].main; // example: "Rain", "Clear", "Clouds"
  const icon = data.weather[0].icon; // example: "01n"
  const isNight = icon.includes("n"); // "n" at the end means night

  let style = "default";

  if (isNight) {
    style = "night";
  } else if (weather === "Clear") {
    style = "sunny";
  } else if (
    weather === "Clouds" ||
    weather === "Mist" ||
    weather === "Haze" ||
    weather === "Fog"
  ) {
    style = "cloudy";
  } else if (
    weather === "Rain" ||
    weather === "Drizzle" ||
    weather === "Thunderstorm"
  ) {
    style = "rainy";
  } else if (weather === "Snow") {
    style = "snowy";
  }

  // replace the old class with the new one
  document.body.className = style;
}

// ---------- Step 7: Button click and Enter key ----------
function handleSearch() {
  const city = cityInput.value.trim();

  if (city === "") {
    errorMessage.textContent = "Please type a city name first.";
    errorMessage.classList.remove("hidden");
    return;
  }

  getWeather(city);
}

searchBtn.addEventListener("click", handleSearch);

cityInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    handleSearch();
  }
});
