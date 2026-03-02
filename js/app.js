class WeatherDashboard {
    constructor() {
        this.currentCity = '';
        this.units = 'metric';
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadPreferences();
        this.loadWeather(this.getDefaultCity());
    }

    bindEvents() {
        document.getElementById('searchBtn').addEventListener('click', () => this.searchCity());
        document.getElementById('citySearch').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchCity();
        });
        document.getElementById('unitToggle').addEventListener('change', (e) => this.toggleUnits(e.target.value));
        document.getElementById('geolocationBtn').addEventListener('click', () => this.getCurrentLocation());
        
        // Listen for storage changes
        window.addEventListener('storage', () => this.renderFavorites());
    }

    async loadWeather(city) {
        this.showLoading();
        this.hideError();
        
        try {
            this.currentCity = city;
            const weatherData = await fetchWeatherData(city, this.units);
            const forecastData = await fetchForecastData(city, this.units);
            
            this.displayCurrentWeather(weatherData);
            this.displayForecast(forecastData);
            this.savePreferences();
            this.renderFavorites();
            this.hideLoading();
            
        } catch (error) {
            this.showError(error.message);
            this.hideLoading();
        }
    }

    async searchCity() {
        const city = document.getElementById('citySearch').value.trim();
        if (city) {
            document.getElementById('citySearch').value = '';
            await this.loadWeather(city);
        }
    }

    async getCurrentLocation() {
        if (!navigator.geolocation) {
            this.showError('Geolocation not supported');
            return;
        }

        this.showLoading();
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    const weatherData = await fetchWeatherByCoords(latitude, longitude, this.units);
                    await this.loadWeather(weatherData.name);
                } catch (error) {
                    this.showError('Unable to get current location weather');
                }
            },
            () => this.showError('Location access denied')
        );
    }

    toggleUnits(units) {
        this.units = units;
        if (this.currentCity) {
            this.loadWeather(this.currentCity);
        }
        this.savePreferences();
    }

    displayCurrentWeather(data) {
        document.getElementById('currentCity').textContent = data.name;
        document.getElementById('currentTemp').textContent = `${Math.round(data.main.temp)}°`;
        document.getElementById('currentDesc').textContent = data.weather[0].description;
        document.getElementById('currentHumidity').textContent = data.main.humidity;
        document.getElementById('currentWind').textContent = data.wind.speed;
        document.getElementById('currentVisibility').textContent = (data.visibility / 1000).toFixed(1);
        document.getElementById('currentIcon').src = getWeatherIcon(data.weather[0].icon);
        document.getElementById('currentIcon').alt = data.weather[0].description;
        
        document.getElementById('currentWeather').classList.remove('hidden');
    }

    displayForecast(data) {
        const grid = document.getElementById('forecastGrid');
        grid.innerHTML = '';

        // Get daily forecast (every 8th item = daily)
        const dailyData = data.list.filter((_, index) => index % 8 === 0).slice(0, 5);

        dailyData.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.className = 'forecast-day';
            dayElement.innerHTML = `
                <h4>${formatDate(day.dt)}</h4>
                <div class="forecast-icon">
                    <img src="${getWeatherIcon(day.weather[0].icon)}" alt="${day.weather[0].description}" width="60">
                </div>
                <div class="forecast-temp">${Math.round(day.main.temp)}°</div>
                <div>${day.weather[0].description}</div>
            `;
            grid.appendChild(dayElement);
        });

        document.getElementById('forecast').classList.remove('hidden');
    }

    renderFavorites() {
        const favoritesContainer = document.getElementById('favorites');
        const favorites = getFavorites();
        favoritesContainer.innerHTML = '';

        favorites.forEach(city => {
            const btn = document.createElement('button');
            btn.className = 'fav-btn';
            btn.textContent = city;
            btn.addEventListener('click', () => this.loadWeather(city));
            favoritesContainer.appendChild(btn);
        });
    }

    loadPreferences() {
        const prefs = loadUserPreferences();
        this.currentCity = prefs.defaultCity;
        this.units = prefs.units;
        document.getElementById('unitToggle').value = this.units;
        document.getElementById('citySearch').placeholder = `Search or use ${this.currentCity}...`;
    }

    savePreferences() {
        saveUserPreferences({
            defaultCity: this.currentCity,
            units: this.units,
            favorites: getFavorites()
        });
    }

    getDefaultCity() {
        return loadUserPreferences().defaultCity;
    }

    showLoading() {
        document.getElementById('loading').classList.remove('hidden');
        document.getElementById('currentWeather').classList.add('hidden');
        document.getElementById('forecast').classList.add('hidden');
    }

    hideLoading() {
        document.getElementById('loading').classList.add('hidden');
    }

    showError(message) {
        const errorEl = document.getElementById('error');
        errorEl.innerHTML = `<i class="fas fa-exclamation-triangle"></i><p>${message}</p>`;
        errorEl.classList.remove('hidden');
    }

    hideError() {
        document.getElementById('error').classList.add('hidden');
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherDashboard();
});
