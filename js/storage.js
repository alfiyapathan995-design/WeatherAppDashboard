// User preferences management
const STORAGE_KEY = 'weatherPreferences';

function saveUserPreferences(prefs) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (error) {
        console.error('Error saving preferences:', error);
    }
}

function loadUserPreferences() {
    try {
        const prefs = localStorage.getItem(STORAGE_KEY);
        return prefs ? JSON.parse(prefs) : {
            defaultCity: 'London',
            units: 'metric',
            favorites: []
        };
    } catch (error) {
        console.error('Error loading preferences:', error);
        return {
            defaultCity: 'London',
            units: 'metric',
            favorites: []
        };
    }
}

function saveFavoriteCity(city) {
    const prefs = loadUserPreferences();
    if (!prefs.favorites.includes(city)) {
        prefs.favorites.push(city);
        saveUserPreferences(prefs);
    }
}

function removeFavoriteCity(city) {
    const prefs = loadUserPreferences();
    prefs.favorites = prefs.favorites.filter(fav => fav !== city);
    saveUserPreferences(prefs);
}

function getFavorites() {
    return loadUserPreferences().favorites;
}
