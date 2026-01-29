// 🔑 PUT YOUR REAL API KEY HERE
const API_KEY = "e4e8a3bf04c5a0497f7baa15b4cdc696";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const searchInput = document.getElementById("searchInput");
const loading = document.getElementById("loading");
const errorEl = document.getElementById("error");
const weatherCard = document.getElementById("weather");

const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

const celsiusBtn = document.getElementById("celsius");
const fahrenheitBtn = document.getElementById("fahrenheit");

let units = "metric";

// Fetch weather data
async function fetchWeather(city) {
  loading.classList.remove("hidden");
  errorEl.classList.add("hidden");
  weatherCard.classList.add("hidden");

  try {
    const response = await fetch(
      `${BASE_URL}?q=${city}&units=${units}&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("City not found or invalid API key");
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    errorEl.textContent = error.message;
    errorEl.classList.remove("hidden");
  } finally {
    loading.classList.add("hidden");
  }
}

// Display weather data
function displayWeather(data) {
  cityEl.textContent = data.name;
  tempEl.textContent = `🌡 Temperature: ${Math.round(data.main.temp)}°`;
  conditionEl.textContent = `☁ Condition: ${data.weather[0].description}`;
  humidityEl.textContent = `💧 Humidity: ${data.main.humidity}%`;
  windEl.textContent = `💨 Wind: ${data.wind.speed} m/s`;

  weatherCard.classList.remove("hidden");
}

// Search on Enter key
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && searchInput.value.trim() !== "") {
    fetchWeather(searchInput.value.trim());
  }
});

// Unit buttons
celsiusBtn.addEventListener("click", () => {
  units = "metric";
  celsiusBtn.classList.add("active");
  fahrenheitBtn.classList.remove("active");
  if (searchInput.value) fetchWeather(searchInput.value);
});

fahrenheitBtn.addEventListener("click", () => {
  units = "imperial";
  fahrenheitBtn.classList.add("active");
  celsiusBtn.classList.remove("active");
  if (searchInput.value) fetchWeather(searchInput.value);
});
