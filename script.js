const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("city");
const result = document.getElementById("result");
const errorDiv = document.getElementById("error");

// 👉 Replace with your OpenWeatherMap API key here
const API_KEY = 'd669284adc386dbff1f475a52c9343ca';

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  getWeather(city);
});

async function getWeather(city) {
  result.innerHTML = "";
  errorDiv.textContent = "";
  if (!city) {
    errorDiv.textContent = "Please enter a city name.";
    return;
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found.");
    const data = await res.json();

    if (!data.sys || data.sys.country !== "IN") {
      errorDiv.textContent = "This app only supports Indian cities.";
      return;
    }

    result.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>${new Date(data.dt * 1000).toLocaleString()}</p>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="${data.weather[0].description}" />
      <h3>${Math.round(data.main.temp)}°C</h3>
      <p>${data.weather[0].description}</p>
      <ul>
        <li><strong>Humidity:</strong> ${data.main.humidity}%</li>
        <li><strong>Pressure:</strong> ${data.main.pressure} hPa</li>
        <li><strong>Wind:</strong> ${data.wind.speed} m/s</li>
        <li><strong>Min/Max:</strong> ${Math.round(data.main.temp_min)}°C / ${Math.round(data.main.temp_max)}°C</li>
        <li><strong>Visibility:</strong> ${data.visibility / 1000} km</li>
      </ul>
    `;
  } catch (err) {
    errorDiv.textContent = err.message;
  }
}