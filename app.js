const $ = (selector) => document.querySelector(selector);
const ui = { time: $('#time'), date: $('#date'), weekday: $('#weekday'), icon: $('#weather-icon'), temp: $('#temperature'), settings: $('#settings'), accent: $('#accent-color'), font: $('#font-choice'), hours: $('#hour-format'), unit: $('#temperature-unit'), neon: $('#neon-effect'), status: $('#weather-status') };
const fonts = { model: '"Roboto Condensed", Impact, sans-serif', mono: '"Share Tech Mono", monospace', orbitron: 'Orbitron, sans-serif', radio: 'VT323, monospace', segmented: '"Digital-7 Mono", "Share Tech Mono", monospace' };
const defaults = { accent: '#00e5e5', font: 'model', hour12: false, celsius: true, neon: true };
const settings = { ...defaults, ...JSON.parse(localStorage.getItem('relogio-settings') || '{}') };
let temperatureC = null;

function updateClock() {
  const now = new Date(); const locale = navigator.language || 'pt-BR';
  ui.time.textContent = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hour12: settings.hour12 }).format(now);
  ui.time.dateTime = now.toISOString();
  ui.date.textContent = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(now);
  ui.weekday.textContent = new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(now).replace('.', '').toUpperCase();
}
function renderTemp() { if (temperatureC === null) return; const value = settings.celsius ? temperatureC : temperatureC * 9 / 5 + 32; ui.temp.textContent = `${Math.round(value)}°${settings.celsius ? 'C' : 'F'}`; }
function weatherIcon(code) { if (code === 0) return '☀'; if (code <= 2) return '⛅'; if (code <= 48) return '☁'; if (code <= 67 || code <= 82) return '🌧'; if (code <= 86) return '❄'; return '⛈'; }
function requestWeather() {
  if (!navigator.geolocation) { ui.status.textContent = 'Localização não disponível.'; return; }
  ui.status.textContent = 'Obtendo localização…';
  navigator.geolocation.getCurrentPosition(async ({ coords }) => {
    try {
      ui.status.textContent = 'Atualizando clima…';
      const query = new URLSearchParams({ latitude: coords.latitude, longitude: coords.longitude, current: 'temperature_2m,weather_code', timezone: 'auto' });
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?${query}`);
      if (!response.ok) throw new Error('weather request failed');
      const data = await response.json(); temperatureC = data.current.temperature_2m; ui.icon.textContent = weatherIcon(data.current.weather_code); renderTemp(); ui.status.textContent = 'Clima atualizado.';
    } catch { ui.status.textContent = 'Não foi possível atualizar o clima.'; }
  }, () => { ui.status.textContent = 'Permita a localização para exibir o clima.'; }, { timeout: 10000, maximumAge: 900000 });
}
function applySettings() { settings.accent = ui.accent.value; settings.font = ui.font.value; settings.hour12 = !ui.hours.checked; settings.celsius = ui.unit.checked; settings.neon = ui.neon.checked; document.documentElement.style.setProperty('--accent', settings.accent); document.documentElement.style.setProperty('--clock-font', fonts[settings.font]); document.body.classList.toggle('no-neon', !settings.neon); localStorage.setItem('relogio-settings', JSON.stringify(settings)); updateClock(); renderTemp(); }

document.documentElement.style.setProperty('--accent', settings.accent); document.documentElement.style.setProperty('--clock-font', fonts[settings.font] || fonts.model); document.body.classList.toggle('no-neon', !settings.neon); ui.accent.value = settings.accent; ui.font.value = settings.font; ui.hours.checked = !settings.hour12; ui.unit.checked = settings.celsius; ui.neon.checked = settings.neon; updateClock(); setInterval(updateClock, 1000);
$('#settings-button').addEventListener('click', () => { ui.settings.hidden = false; }); $('#close-settings').addEventListener('click', () => { ui.settings.hidden = true; }); $('#save-settings').addEventListener('click', () => { applySettings(); ui.settings.hidden = true; }); $('#weather-button').addEventListener('click', requestWeather); ui.accent.addEventListener('input', (event) => document.documentElement.style.setProperty('--accent', event.target.value));
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js'));
