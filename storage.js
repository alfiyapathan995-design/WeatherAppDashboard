export function savePreferences(prefs) {
  localStorage.setItem('weatherPrefs', JSON.stringify(prefs));
}

export function loadPreferences() {
  const prefs = localStorage.getItem('weatherPrefs');
  return prefs
    ? JSON.parse(prefs)
    : { defaultCity: 'London', units: 'metric', theme: 'light' };
}