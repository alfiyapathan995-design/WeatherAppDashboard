const API_KEY = '4c07379c1cb9c3f999c7994f1e7b247c'; // Replace with your OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

async function fetchWeatherData(city, units = 'metric') {
    try {
        const response = await fetch(
            `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=${units}`
        );
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        return await response.json();
    } catch (error) {
        throw new Error(`Error fetching weather: ${error.message}`);
    }
}

async function fetchForecastData(city, units = 'metric') {
    try {
        const response = await fetch(
            `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=${units}`
        );
        
        if (!response.ok) {
            throw new Error('Forecast not available');
        }
        
        return await response.json();
    } catch (error) {
        throw new Error(`Error fetching forecast: ${error.message}`);
    }
}

async function fetchWeatherByCoords(lat, lon, units = 'metric') {
    try {
        const response = await fetch(
            `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}`
        );
        
        if (!response.ok) {
            throw new Error('Location not found');
        }
        
        return await response.json();
    } catch (error) {
        throw new Error(`Error fetching location weather: ${error.message}`);
    }
}

function getWeatherIcon(iconCode) {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

function formatDate(timestamp) {
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    }).format(new Date(timestamp * 1000));
}
