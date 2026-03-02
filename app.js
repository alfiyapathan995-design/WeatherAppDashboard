import { getWeather, getForecast } from './api.js';
import { savePreferences, loadPreferences } from './storage.js';

const prefs = loadPreferences();
const cityInput = document.getElementById('city-input');
const weatherContainer = document.getElementById('weather');

async function displayWeather(city) {
  try {
    weatherContainer.innerHTML = '<p>Loading...</p>';
    const weather = await getWeather(city);
    const forecast = await getForecast(city);

    weatherContainer.innerHTML = `
      <h2>${city}</h2>
      <p>${weather.temp}°C - ${weather.desc}</p>
      <p>Humidity: ${weather.humidity}% | Wind: ${weather.wind} m/s</p>
      <div class="forecast">
        ${forecast.map(f => `<div>${f.dt_txt.split(' ')[0]}: ${f.main.temp}°C</div>`).join('')}
      </div>
    `;
    savePreferences({ ...prefs, defaultCity: city });
  } catch (err) {
    weatherContainer.innerHTML = `<p>Error: ${err.message}</p>`;
  }
}

// Event listener for search
document.getElementById('search-btn').addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) displayWeather(city);
});

// Load default city on startup
displayWeather(prefs.defaultCity);