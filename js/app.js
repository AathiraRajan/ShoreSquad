// Crew Management Module
const crewModule = (() => {
    const form = document.getElementById("crew-form");
    const list = document.getElementById("crew-list");
    
    const addCrewMember = (name) => {
        const item = document.createElement("li");
        item.className = "crew-member";
        item.innerHTML = `
            <span>${name}</span>
            <button class="remove-btn" aria-label="Remove member">
                <i class="delete-icon">✕</i>
            </button>
        `;
        
        item.querySelector('.remove-btn').addEventListener('click', () => {
            item.classList.add('fade-out');
            setTimeout(() => item.remove(), 300);
        });
        
        list.appendChild(item);
    };
    
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameInput = document.getElementById("crew-name");
        const name = nameInput.value.trim();
        
        if (name) {
            addCrewMember(name);
            nameInput.value = "";
            nameInput.focus();
        }
    });
    
    return { addCrewMember };
})();

// Weather Module
const weatherModule = (() => {
    const container = document.getElementById("weather-container");
    const API_KEY = "944f9b39831f91e0165df3ae9dab3947";
    const LAT = 1.381497;
    const LON = 103.955574;
    
    const showLoading = () => {
        container.innerHTML = '<div class="loading"></div>';
    };
    
    const showError = () => {
        container.innerHTML = `
            <div class="error">
                <p>⚠️ Unable to load weather data</p>
                <button class="button retry-btn">Retry</button>
            </div>
        `;
        container.querySelector('.retry-btn').addEventListener('click', getWeather);
    };
    
    const getWeatherIcon = (code) => {
        const icons = {
            '01d': '☀️', '01n': '🌙',
            '02d': '⛅', '02n': '⛅',
            '03': '☁️', '04': '☁️',
            '09': '🌧️', '10': '🌦️',
            '11': '⛈️', '13': '❄️',
            '50': '🌫️'
        };
        return icons[code] || icons[code.substring(0, 2)] || '🌡️';
    };
    
    const getWeather = async () => {
        showLoading();
        
        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${LAT}&lon=${LON}&units=metric&appid=${API_KEY}`
            );
            
            if (!response.ok) throw new Error('Weather API error');
            
            const data = await response.json();
            renderWeather(data);
        } catch (error) {
            console.error('Weather fetch error:', error);
            showError();
        }
    };
    
    const renderWeather = (data) => {
        container.innerHTML = `
            <div class="weather-card">
                <div class="weather-header">
                    <h3>${data.name} Weather</h3>
                    <div class="weather-icon">${getWeatherIcon(data.weather[0].icon)}</div>
                </div>
                <div class="weather-details">
                    <p><strong>Temperature:</strong> ${Math.round(data.main.temp)}°C</p>
                    <p><strong>Feels Like:</strong> ${Math.round(data.main.feels_like)}°C</p>
                    <p><strong>Condition:</strong> ${data.weather[0].description}</p>
                </div>
                <div class="weather-stats">
                    <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
                    <p><strong>Wind:</strong> ${Math.round(data.wind.speed * 3.6)} km/h</p>
                    <p><strong>Pressure:</strong> ${data.main.pressure} hPa</p>
                </div>
            </div>
        `;
    };
    
    return { getWeather };
})();

// Initialize modules
document.addEventListener('DOMContentLoaded', () => {
    weatherModule.getWeather();
    
    // Add sample crew members
    ['Alex Morgan', 'Taylor Swift', 'Jamie Lee'].forEach(name => {
        crewModule.addCrewMember(name);
    });
});