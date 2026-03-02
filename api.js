const API_KEY = 'your_api_key_here';

// Fetch current weather
export async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) throw new Error('City not found');
    const data = await response.json();
    return {
      temp: data.main.temp,
      desc: data.weather[0].description,
      humidity: data.main.humidity,
      wind: data.wind.speed,
      icon: data.weather[0].icon,
    };
  } catch (err) {
    console.error(err);
    throw err;
  }
}

// Fetch 5-day forecast
export async function getForecast(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) throw new Error('Forecast not found');
    const data = await response.json();
    return data.list.filter((item, index) => index % 8 === 0); // daily forecast
  } catch (err) {
    console.error(err);
    throw err;
  }
}