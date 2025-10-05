// 

// Squid Game Themed Weather Intelligence App JavaScript

class WeatherGame {
    constructor() {
        this.apiKey = '4a0f6813fd8f8f605a93e179d34fd410'; // Replace with your OpenWeatherMap API key
        this.currentUnit = 'celsius';
        this.currentLocation = { lat: 37.5665, lon: 126.9780, name: 'Seoul, South Korea' };
        this.map = null;
        this.hourlyChart = null;
        this.dailyChart = null;
        this.weatherLayers = {};
        this.recentSearches = this.getRecentSearches();
        this.isLoading = false;
        
        // Enhanced sample data with Seoul theme
        this.sampleData = {
            "current": {
                "location": "Seoul, South Korea",
                "temperature": 32,
                "temperatureF": 89.6,
                "condition": "Partly Cloudy",
                "icon": "02d",
                "humidity": 65,
                "windSpeed": 12,
                "windDirection": "NW",
                "visibility": 10,
                "pressure": 1013,
                "uvIndex": 6,
                "feelsLike": 35
            },
            "hourly": [
                {"time": "12:00", "temp": 32, "icon": "02d", "precipitation": 10},
                {"time": "13:00", "temp": 34, "icon": "01d", "precipitation": 5},
                {"time": "14:00", "temp": 36, "icon": "01d", "precipitation": 0},
                {"time": "15:00", "temp": 38, "icon": "01d", "precipitation": 0},
                {"time": "16:00", "temp": 37, "icon": "02d", "precipitation": 15},
                {"time": "17:00", "temp": 35, "icon": "02d", "precipitation": 20},
                {"time": "18:00", "temp": 33, "icon": "03d", "precipitation": 25},
                {"time": "19:00", "temp": 30, "icon": "03n", "precipitation": 30},
                {"time": "20:00", "temp": 28, "icon": "01n", "precipitation": 5},
                {"time": "21:00", "temp": 26, "icon": "01n", "precipitation": 0},
                {"time": "22:00", "temp": 24, "icon": "01n", "precipitation": 0},
                {"time": "23:00", "temp": 23, "icon": "01n", "precipitation": 0}
            ],
            "daily": [
                {"day": "Today", "high": 38, "low": 25, "icon": "02d", "description": "Partly Cloudy", "precipitation": 20},
                {"day": "Tomorrow", "high": 35, "low": 23, "icon": "10d", "description": "Light Rain", "precipitation": 60},
                {"day": "Wednesday", "high": 33, "low": 22, "icon": "04d", "description": "Cloudy", "precipitation": 40},
                {"day": "Thursday", "high": 36, "low": 24, "icon": "01d", "description": "Sunny", "precipitation": 10},
                {"day": "Friday", "high": 39, "low": 26, "icon": "01d", "description": "Sunny", "precipitation": 5},
                {"day": "Saturday", "high": 37, "low": 25, "icon": "02d", "description": "Partly Cloudy", "precipitation": 15},
                {"day": "Sunday", "high": 34, "low": 23, "icon": "03d", "description": "Cloudy", "precipitation": 35}
            ],
            "alerts": [
                {
                    "title": "Heat Wave Alert",
                    "description": "High temperatures expected across the region. Players advised to stay hydrated and avoid outdoor activities during peak hours.",
                    "severity": "high",
                    "startTime": "Today 10:00 AM",
                    "endTime": "Today 6:00 PM",
                    "areas": ["Seoul", "Busan", "Incheon"]
                }
            ]
        };
        
        this.gameLocations = [
            "Seoul, South Korea", "Tokyo, Japan", "New York, USA", "London, UK", 
            "Paris, France", "Berlin, Germany", "Sydney, Australia", "Mumbai, India",
            "Beijing, China", "Bangkok, Thailand", "Singapore", "Hong Kong",
            "New Delhi, India", "Mumbai, India", "Bengaluru, India", "Chennai, India", 
            "Kolkata, India", "Hyderabad, India", "Pune, India", "Ahmedabad, India"
        ];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.populateLocationsList();
        this.updateCurrentTime();
        this.loadWeatherData();
        this.showCurrentTab();
        this.initializeGeometricEffects();
        
        // Update time every second with smooth animation
        setInterval(() => this.updateCurrentTime(), 1000);
        
        // Initialize Chart.js defaults for Squid Game theme
        this.setupChartDefaults();
    }

    setupEventListeners() {
        // Search functionality with enhanced error handling
        document.getElementById('searchBtn').addEventListener('click', () => this.searchLocation());
        document.getElementById('citySearch').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchLocation();
        });
        
        // Enhanced input effects
        const searchInput = document.getElementById('citySearch');
        searchInput.addEventListener('focus', this.handleInputFocus.bind(this));
        searchInput.addEventListener('blur', this.handleInputBlur.bind(this));
        searchInput.addEventListener('input', this.handleInputChange.bind(this));
        
        // Location button with enhanced feedback
        document.getElementById('locationBtn').addEventListener('click', () => this.getCurrentLocation());
        
        // Unit toggle with smooth transition
        document.getElementById('unitToggle').addEventListener('click', () => this.toggleUnit());
        
        // Tab navigation with smooth transitions
        document.querySelectorAll('.game-tab').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.closest('.game-tab').dataset.tab));
        });
        
        // Error modal handlers
        document.getElementById('retryBtn').addEventListener('click', () => this.retryWeatherData());
        document.getElementById('closeErrorBtn').addEventListener('click', () => this.hideError());
        
        // Enhanced button hover effects
        this.setupButtonEffects();
        
        // Smooth scroll for forecast sections
        this.setupSmoothScrolling();
    }

    setupButtonEffects() {
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('mouseenter', this.handleButtonHover.bind(this));
            btn.addEventListener('mouseleave', this.handleButtonLeave.bind(this));
            btn.addEventListener('click', this.handleButtonClick.bind(this));
        });
    }

    handleButtonHover(e) {
        const btn = e.target.closest('.btn');
        btn.style.transform = 'translateY(-2px) scale(1.02)';
        btn.style.transition = 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)';
    }

    handleButtonLeave(e) {
        const btn = e.target.closest('.btn');
        btn.style.transform = 'translateY(0) scale(1)';
    }

    handleButtonClick(e) {
        const btn = e.target.closest('.btn');
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = 'translateY(0) scale(1)';
        }, 150);
    }

    handleInputFocus(e) {
        const wrapper = e.target.parentElement;
        wrapper.style.transform = 'scale(1.01)';
        wrapper.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    }

    handleInputBlur(e) {
        const wrapper = e.target.parentElement;
        wrapper.style.transform = 'scale(1)';
    }

    handleInputChange(e) {
        // Clear any previous error states when user starts typing
        this.clearInputError();
    }

    clearInputError() {
        const searchInput = document.getElementById('citySearch');
        searchInput.style.borderColor = '';
        searchInput.style.backgroundColor = '';
    }

    showInputError() {
        const searchInput = document.getElementById('citySearch');
        searchInput.style.borderColor = '#FF1744';
        searchInput.style.backgroundColor = 'rgba(255, 23, 68, 0.05)';
        
        // Clear error styling after 3 seconds
        setTimeout(() => {
            this.clearInputError();
        }, 3000);
    }

    setupSmoothScrolling() {
        document.querySelectorAll('.hourly-forecast, .daily-forecast').forEach(container => {
            let isDown = false;
            let startX;
            let scrollLeft;

            container.addEventListener('mousedown', (e) => {
                isDown = true;
                container.classList.add('active');
                startX = e.pageX - container.offsetLeft;
                scrollLeft = container.scrollLeft;
                container.style.cursor = 'grabbing';
            });

            container.addEventListener('mouseleave', () => {
                isDown = false;
                container.classList.remove('active');
                container.style.cursor = 'grab';
            });

            container.addEventListener('mouseup', () => {
                isDown = false;
                container.classList.remove('active');
                container.style.cursor = 'grab';
            });

            container.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - container.offsetLeft;
                const walk = (x - startX) * 2;
                container.scrollLeft = scrollLeft - walk;
            });
        });
    }

    setupChartDefaults() {
        Chart.defaults.font.family = 'Inter, -apple-system, BlinkMacSystemFont, sans-serif';
        Chart.defaults.color = '#000000';
        Chart.defaults.plugins.legend.labels.usePointStyle = true;
        Chart.defaults.plugins.legend.labels.pointStyle = 'circle';
        Chart.defaults.elements.point.radius = 6;
        Chart.defaults.elements.point.hoverRadius = 8;
        Chart.defaults.elements.line.borderWidth = 3;
        Chart.defaults.elements.line.tension = 0.4;
    }

    populateLocationsList() {
        const datalist = document.getElementById('cities-list');
        datalist.innerHTML = ''; // Clear existing options
        
        this.gameLocations.forEach(location => {
            const option = document.createElement('option');
            option.value = location;
            datalist.appendChild(option);
        });
    }

    updateCurrentTime() {
        const now = new Date();
        const timeString = now.toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
        
        const timeElement = document.getElementById('currentTime');
        if (timeElement.textContent !== timeString) {
            timeElement.style.opacity = '0.7';
            setTimeout(() => {
                timeElement.textContent = timeString;
                timeElement.style.opacity = '1';
            }, 150);
        }
    }

    initializeGeometricEffects() {
        // Enhanced particle system for geometric ambiance
        setInterval(() => {
            this.createGeometricParticle();
        }, 3000);
    }

    createGeometricParticle() {
        const container = document.querySelector('.geometric-background');
        if (!container) return;

        const shapes = ['triangle', 'circle', 'square'];
        const colors = ['#FF69B4', '#FF1744', '#00E676'];
        
        const particle = document.createElement('div');
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.cssText = `
            position: absolute;
            width: 8px;
            height: 8px;
            background: ${color};
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: 0;
            z-index: 1;
            ${shape === 'circle' ? 'border-radius: 50%;' : ''}
            ${shape === 'triangle' ? 'clip-path: polygon(50% 0%, 0% 100%, 100% 100%);' : ''}
        `;
        
        container.appendChild(particle);
        
        // Animate particle
        particle.animate([
            { opacity: 0, transform: 'translateY(0px) scale(0.5) rotate(0deg)' },
            { opacity: 1, transform: 'translateY(-80px) scale(1) rotate(180deg)' },
            { opacity: 0, transform: 'translateY(-160px) scale(0.5) rotate(360deg)' }
        ], {
            duration: 4000,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => particle.remove();
    }

    async searchLocation() {
        const locationName = document.getElementById('citySearch').value.trim();
        if (!locationName) {
            this.showInputError();
            this.showError('Please enter a location name to search.');
            return;
        }
        
        this.showLoading(true, 'Searching for location...');
        
        try {
            // Simulate API delay for smooth UX
            await this.delay(1000);
            
            // Enhanced location validation
            const isValidLocation = this.validateLocation(locationName);
            
            if (!isValidLocation && this.apiKey === 'demo_key_replace_with_real') {
                throw new Error('Location not found in demo mode');
            }
            
            // In a real implementation, you would call the geocoding API here
            if (this.apiKey !== 'demo_key_replace_with_real') {
                try {
                    const locationData = await this.geocodeLocation(locationName);
                    if (locationData) {
                        this.currentLocation = locationData;
                        await this.fetchWeatherData(locationData.lat, locationData.lon);
                    } else {
                        throw new Error('Location not found');
                    }
                } catch (apiError) {
                    console.warn('API error:', apiError);
                    // Fall back to sample data with the searched location name
                    this.updateLocationName(locationName);
                    this.loadWeatherData();
                }
            } else {
                // Use sample data with the searched location
                this.updateLocationName(locationName);
                this.loadWeatherData();
            }
            
            this.addToRecentSearches(locationName);
            this.clearInputError();
            this.showLoading(false);
            
        } catch (error) {
            console.error('Search error:', error);
            this.showInputError();
            this.showError(`Unable to find weather data for "${locationName}". Please try a different location or check your spelling.`);
            this.showLoading(false);
        }
    }

    validateLocation(locationName) {
        // Basic validation for common location patterns
        const cleanLocation = locationName.toLowerCase().trim();
        
        // Check if it's in our predefined list
        const isInList = this.gameLocations.some(location => 
            location.toLowerCase().includes(cleanLocation) || 
            cleanLocation.includes(location.toLowerCase().split(',')[0].toLowerCase())
        );
        
        if (isInList) return true;
        
        // Basic pattern matching for valid location names
        const locationPattern = /^[a-zA-Z\s,.-]+$/;
        const hasValidLength = cleanLocation.length >= 2 && cleanLocation.length <= 50;
        const hasValidPattern = locationPattern.test(cleanLocation);
        
        return hasValidLength && hasValidPattern;
    }

    async getCurrentLocation() {
        if (!navigator.geolocation) {
            this.showError('Geolocation is not supported by your browser. Please search for a location manually.');
            return;
        }

        this.showLoading(true, 'Getting your location...');
        
        try {
            const position = await this.getPosition();
            this.currentLocation = {
                lat: position.coords.latitude,
                lon: position.coords.longitude,
                name: 'Your Current Location'
            };
            
            if (this.apiKey !== 'demo_key_replace_with_real') {
                try {
                    await this.fetchWeatherData(this.currentLocation.lat, this.currentLocation.lon);
                } catch (apiError) {
                    console.warn('API error:', apiError);
                    // Fall back to sample data
                    await this.delay(500);
                    this.updateLocationName('Your Current Location');
                    this.loadWeatherData();
                }
            } else {
                await this.delay(800);
                this.updateLocationName('Your Current Location');
                this.loadWeatherData();
            }
            
            this.showLoading(false);
        } catch (error) {
            console.error('Geolocation error:', error);
            let errorMessage = 'Unable to access your location.';
            
            if (error.code === 1) {
                errorMessage = 'Location access denied. Please enable location services and try again.';
            } else if (error.code === 2) {
                errorMessage = 'Location unavailable. Please search for a location manually.';
            } else if (error.code === 3) {
                errorMessage = 'Location request timed out. Please try again or search manually.';
            }
            
            this.showError(errorMessage);
            this.showLoading(false);
        }
    }

    getPosition() {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000
            });
        });
    }

    async geocodeLocation(locationName) {
        if (this.apiKey === 'demo_key_replace_with_real') return null;
        
        try {
            const response = await fetch(
                `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(locationName)}&limit=1&appid=${this.apiKey}`
            );
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            const data = await response.json();
            if (!data || data.length === 0) {
                throw new Error('Location not found');
            }
            
            return {
                lat: data[0].lat,
                lon: data[0].lon,
                name: data[0].name + (data[0].country ? `, ${data[0].country}` : '')
            };
        } catch (error) {
            console.error('Geocoding error:', error);
            throw new Error('Failed to find the specified location');
        }
    }

    async fetchWeatherData(lat, lon) {
        if (this.apiKey === 'demo_key_replace_with_real') {
            this.loadWeatherData();
            return;
        }
        
        try {
            const [currentWeather, forecast] = await Promise.all([
                this.fetchCurrentWeather(lat, lon),
                this.fetchForecastData(lat, lon)
            ]);
            
            this.updateCurrentWeather(currentWeather);
            this.updateHourlyForecast(forecast.hourly);
            this.updateDailyForecast(forecast.daily);
            
        } catch (error) {
            console.error('Weather fetch error:', error);
            throw new Error('Failed to retrieve weather data');
        }
    }

    async fetchCurrentWeather(lat, lon) {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        return this.formatCurrentWeatherData(data);
    }

    async fetchForecastData(lat, lon) {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        return this.formatForecastData(data);
    }

    formatCurrentWeatherData(data) {
        return {
            location: data.name + (data.sys?.country ? `, ${data.sys.country}` : ''),
            temperature: Math.round(data.main.temp),
            temperatureF: Math.round(data.main.temp * 9/5 + 32),
            condition: this.capitalizeWords(data.weather[0].description),
            icon: data.weather[0].icon,
            humidity: data.main.humidity,
            windSpeed: Math.round((data.wind?.speed || 0) * 3.6),
            windDirection: this.getWindDirection(data.wind?.deg || 0),
            visibility: Math.round((data.visibility || 10000) / 1000),
            pressure: data.main.pressure,
            uvIndex: 6, // Would need separate UV API call
            feelsLike: Math.round(data.main.feels_like)
        };
    }

    formatForecastData(data) {
        const hourly = data.list.slice(0, 12).map(item => ({
            time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: false
            }),
            temp: Math.round(item.main.temp),
            icon: item.weather[0].icon,
            precipitation: Math.round((item.pop || 0) * 100)
        }));

        const daily = this.groupForecastByDay(data.list);

        return { hourly, daily };
    }

    groupForecastByDay(forecastList) {
        const dailyData = {};
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const today = new Date();
        
        forecastList.forEach(item => {
            const date = new Date(item.dt * 1000);
            const dayKey = date.toDateString();
            
            if (!dailyData[dayKey]) {
                let dayName;
                const isToday = date.toDateString() === today.toDateString();
                const isTomorrow = date.toDateString() === new Date(today.getTime() + 24 * 60 * 60 * 1000).toDateString();
                
                if (isToday) dayName = 'Today';
                else if (isTomorrow) dayName = 'Tomorrow';
                else dayName = days[date.getDay()];
                
                dailyData[dayKey] = {
                    day: dayName,
                    temps: [],
                    icons: [],
                    descriptions: [],
                    precipitation: []
                };
            }
            
            dailyData[dayKey].temps.push(item.main.temp);
            dailyData[dayKey].icons.push(item.weather[0].icon);
            dailyData[dayKey].descriptions.push(item.weather[0].description);
            dailyData[dayKey].precipitation.push((item.pop || 0) * 100);
        });

        return Object.values(dailyData).slice(0, 7).map(day => ({
            day: day.day,
            high: Math.round(Math.max(...day.temps)),
            low: Math.round(Math.min(...day.temps)),
            icon: day.icons[0],
            description: this.capitalizeWords(day.descriptions[0]),
            precipitation: Math.round(Math.max(...day.precipitation))
        }));
    }

    capitalizeWords(str) {
        return str.replace(/\w\S*/g, (txt) => 
            txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
    }

    getWindDirection(degrees) {
        const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 
                           'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
        const index = Math.round((degrees || 0) / 22.5) % 16;
        return directions[index];
    }

    toggleUnit() {
        this.currentUnit = this.currentUnit === 'celsius' ? 'fahrenheit' : 'celsius';
        
        // Animate the toggle button
        const toggleBtn = document.getElementById('unitToggle');
        toggleBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            toggleBtn.style.transform = 'scale(1)';
            this.updateTemperatureDisplay();
        }, 150);
    }

    updateTemperatureDisplay() {
        const currentTemp = document.getElementById('currentTemp');
        const feelsLike = document.getElementById('feelsLike');
        
        // Smooth temperature transition
        currentTemp.style.opacity = '0.6';
        feelsLike.style.opacity = '0.6';
        
        setTimeout(() => {
            if (this.currentUnit === 'celsius') {
                currentTemp.textContent = `${this.sampleData.current.temperature}°C`;
                feelsLike.textContent = `Feels like ${this.sampleData.current.feelsLike}°C`;
            } else {
                currentTemp.textContent = `${this.sampleData.current.temperatureF}°F`;
                feelsLike.textContent = `Feels like ${Math.round(this.sampleData.current.feelsLike * 9/5 + 32)}°F`;
            }
            
            currentTemp.style.opacity = '1';
            feelsLike.style.opacity = '1';
        }, 150);
        
        // Update charts if they exist
        if (this.hourlyChart) this.updateHourlyChart();
        if (this.dailyChart) this.updateDailyChart();
        
        // Update forecast displays
        this.updateHourlyForecast(this.sampleData.hourly);
        this.updateDailyForecast(this.sampleData.daily);
    }

    switchTab(tabName) {
        // Remove active state from all tabs
        document.querySelectorAll('.game-tab').forEach(btn => {
            btn.classList.remove('active');
            btn.style.transform = 'scale(1)';
        });
        
        // Add active state to clicked tab with animation
        const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
        activeTab.classList.add('active');
        activeTab.style.transform = 'scale(1.02)';
        
        setTimeout(() => {
            activeTab.style.transform = 'scale(1)';
        }, 200);
        
        // Hide all tab panes with fade out
        document.querySelectorAll('.game-pane').forEach(pane => {
            pane.style.opacity = '0';
            pane.style.transform = 'translateY(10px)';
            setTimeout(() => {
                pane.classList.remove('active');
            }, 200);
        });
        
        // Show target tab pane with fade in
        setTimeout(() => {
            const targetTab = document.getElementById(`${tabName}-tab`);
            if (targetTab) {
                targetTab.classList.add('active');
                targetTab.style.opacity = '1';
                targetTab.style.transform = 'translateY(0)';
                
                // Initialize tab-specific content
                if (tabName === 'hourly' && !this.hourlyChart) {
                    setTimeout(() => this.createHourlyChart(), 300);
                } else if (tabName === 'daily' && !this.dailyChart) {
                    setTimeout(() => this.createDailyChart(), 300);
                } else if (tabName === 'map' && !this.map) {
                    setTimeout(() => this.initializeMap(), 300);
                }
            }
        }, 200);
    }

    showCurrentTab() {
        document.querySelector('[data-tab="current"]').classList.add('active');
    }

    loadWeatherData() {
        this.updateCurrentWeather(this.sampleData.current);
        this.updateHourlyForecast(this.sampleData.hourly);
        this.updateDailyForecast(this.sampleData.daily);
        this.updateWeatherAlerts(this.sampleData.alerts);
    }

    updateCurrentWeather(data) {
        // Animate weather icon change
        const weatherIcon = document.getElementById('weatherIcon');
        const iconFrame = weatherIcon.parentElement;
        
        iconFrame.style.transform = 'scale(0.9) rotate(-10deg)';
        iconFrame.style.opacity = '0.7';
        
        setTimeout(() => {
            document.getElementById('currentLocation').textContent = data.location;
            weatherIcon.src = `https://openweathermap.org/img/wn/${data.icon}@4x.png`;
            document.getElementById('weatherCondition').textContent = data.condition;
            document.getElementById('humidity').textContent = `${data.humidity}%`;
            document.getElementById('windSpeed').textContent = `${data.windSpeed} km/h ${data.windDirection}`;
            document.getElementById('visibility').textContent = `${data.visibility} km`;
            document.getElementById('pressure').textContent = `${data.pressure} hPa`;
            document.getElementById('uvIndex').textContent = data.uvIndex;
            
            // Set UV index color with animation
            const uvElement = document.getElementById('uvIndex');
            uvElement.className = 'stat-value';
            if (data.uvIndex <= 2) uvElement.classList.add('uv-low');
            else if (data.uvIndex <= 5) uvElement.classList.add('uv-moderate');
            else if (data.uvIndex <= 7) uvElement.classList.add('uv-high');
            else if (data.uvIndex <= 10) uvElement.classList.add('uv-very-high');
            else uvElement.classList.add('uv-extreme');
            
            iconFrame.style.transform = 'scale(1) rotate(0deg)';
            iconFrame.style.opacity = '1';
        }, 300);
        
        this.updateTemperatureDisplay();
        
        // Animate stats with stagger effect
        setTimeout(() => {
            document.querySelectorAll('.stat-item').forEach((stat, index) => {
                setTimeout(() => {
                    stat.style.transform = 'translateY(-3px) scale(1.02)';
                    setTimeout(() => {
                        stat.style.transform = 'translateY(0) scale(1)';
                    }, 200);
                }, index * 100);
            });
        }, 500);
    }

    updateHourlyForecast(data) {
        const container = document.getElementById('hourlyForecast');
        container.innerHTML = '';
        
        data.forEach((item, index) => {
            const hourlyItem = document.createElement('div');
            hourlyItem.className = 'hourly-item';
            hourlyItem.style.opacity = '0';
            hourlyItem.style.transform = 'translateY(20px)';
            
            const temp = this.currentUnit === 'celsius' ? 
                `${item.temp}°C` : `${Math.round(item.temp * 9/5 + 32)}°F`;
            
            hourlyItem.innerHTML = `
                <div class="hourly-time">${item.time}</div>
                <div class="hourly-icon">
                    <img src="https://openweathermap.org/img/wn/${item.icon}@2x.png" alt="Weather" loading="lazy">
                </div>
                <div class="hourly-temp">${temp}</div>
                <div class="hourly-precipitation">
                    💧 ${item.precipitation}%
                </div>
            `;
            
            container.appendChild(hourlyItem);
            
            // Animate item appearance with stagger
            setTimeout(() => {
                hourlyItem.style.opacity = '1';
                hourlyItem.style.transform = 'translateY(0)';
            }, index * 80);
        });
    }

    updateDailyForecast(data) {
        const container = document.getElementById('dailyForecast');
        container.innerHTML = '';
        
        data.forEach((item, index) => {
            const dailyItem = document.createElement('div');
            dailyItem.className = 'daily-item';
            dailyItem.style.opacity = '0';
            dailyItem.style.transform = 'translateX(-30px)';
            
            const high = this.currentUnit === 'celsius' ? 
                `${item.high}°C` : `${Math.round(item.high * 9/5 + 32)}°F`;
            const low = this.currentUnit === 'celsius' ? 
                `${item.low}°C` : `${Math.round(item.low * 9/5 + 32)}°F`;
            
            dailyItem.innerHTML = `
                <div class="daily-day">${item.day}</div>
                <div class="daily-icon">
                    <img src="https://openweathermap.org/img/wn/${item.icon}@2x.png" alt="Weather" loading="lazy">
                </div>
                <div class="daily-description">${item.description}</div>
                <div class="daily-precipitation">💧 ${item.precipitation}%</div>
                <div class="daily-temps">
                    <span class="daily-high">${high}</span>
                    <span class="daily-low">${low}</span>
                </div>
            `;
            
            container.appendChild(dailyItem);
            
            // Animate item appearance with stagger
            setTimeout(() => {
                dailyItem.style.opacity = '1';
                dailyItem.style.transform = 'translateX(0)';
            }, index * 120);
        });
    }

    updateWeatherAlerts(data) {
        const container = document.getElementById('weatherAlerts');
        
        if (!data || data.length === 0) {
            container.innerHTML = `
                <div class="alert-item severity-low">
                    <div class="alert-header">
                        <h4 class="alert-title">🎮 Game Status: All Clear</h4>
                        <span class="alert-severity severity-low">Safe</span>
                    </div>
                    <div class="alert-description">
                        Weather conditions are normal. All players may continue outdoor activities without restrictions.
                    </div>
                </div>
            `;
            return;
        }
        
        container.innerHTML = '';
        
        data.forEach((alert, index) => {
            const alertItem = document.createElement('div');
            alertItem.className = `alert-item severity-${alert.severity}`;
            alertItem.style.opacity = '0';
            alertItem.style.transform = 'scale(0.95)';
            
            alertItem.innerHTML = `
                <div class="alert-header">
                    <h4 class="alert-title">${alert.title}</h4>
                    <span class="alert-severity severity-${alert.severity}">${alert.severity.toUpperCase()}</span>
                </div>
                <div class="alert-description">${alert.description}</div>
                <div class="alert-details">
                    <div class="alert-time">
                        🕐 ${alert.startTime} - ${alert.endTime}
                    </div>
                    <div class="alert-areas">
                        📍 ${alert.areas.join(', ')}
                    </div>
                </div>
            `;
            
            container.appendChild(alertItem);
            
            // Animate alert appearance with stagger
            setTimeout(() => {
                alertItem.style.opacity = '1';
                alertItem.style.transform = 'scale(1)';
            }, index * 250);
        });
    }

    createHourlyChart() {
        const ctx = document.getElementById('hourlyChart').getContext('2d');
        const labels = this.sampleData.hourly.map(item => item.time);
        const temperatures = this.sampleData.hourly.map(item => 
            this.currentUnit === 'celsius' ? item.temp : Math.round(item.temp * 9/5 + 32)
        );
        
        this.hourlyChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: `Temperature (${this.currentUnit === 'celsius' ? '°C' : '°F'})`,
                    data: temperatures,
                    borderColor: '#FF69B4',
                    backgroundColor: 'rgba(255, 105, 180, 0.1)',
                    borderWidth: 4,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#FF1744',
                    pointBorderColor: '#FFFFFF',
                    pointBorderWidth: 3,
                    pointRadius: 8,
                    pointHoverRadius: 12,
                    pointHoverBackgroundColor: '#FF1744',
                    pointHoverBorderColor: '#FFFFFF'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            font: {
                                family: 'Inter',
                                size: 14,
                                weight: '600'
                            },
                            color: '#000000',
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#000000',
                        bodyColor: '#000000',
                        borderColor: '#FF69B4',
                        borderWidth: 2,
                        cornerRadius: 8,
                        titleFont: {
                            family: 'Inter',
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            family: 'Inter',
                            size: 12
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: 'rgba(255, 105, 180, 0.2)',
                            lineWidth: 1
                        },
                        ticks: {
                            color: '#000000',
                            font: {
                                family: 'Inter',
                                size: 12
                            }
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(255, 105, 180, 0.2)',
                            lineWidth: 1
                        },
                        ticks: {
                            color: '#000000',
                            font: {
                                family: 'Inter',
                                size: 12
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeInOutCubic'
                }
            }
        });
    }

    createDailyChart() {
        const ctx = document.getElementById('dailyChart').getContext('2d');
        const labels = this.sampleData.daily.map(item => item.day);
        const highs = this.sampleData.daily.map(item => 
            this.currentUnit === 'celsius' ? item.high : Math.round(item.high * 9/5 + 32)
        );
        const lows = this.sampleData.daily.map(item => 
            this.currentUnit === 'celsius' ? item.low : Math.round(item.low * 9/5 + 32)
        );
        
        this.dailyChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: `High (${this.currentUnit === 'celsius' ? '°C' : '°F'})`,
                        data: highs,
                        borderColor: '#FF1744',
                        backgroundColor: 'rgba(255, 23, 68, 0.1)',
                        borderWidth: 4,
                        fill: false,
                        tension: 0.4,
                        pointBackgroundColor: '#FF1744',
                        pointBorderColor: '#FFFFFF',
                        pointBorderWidth: 3,
                        pointRadius: 8,
                        pointHoverRadius: 12
                    },
                    {
                        label: `Low (${this.currentUnit === 'celsius' ? '°C' : '°F'})`,
                        data: lows,
                        borderColor: '#00E676',
                        backgroundColor: 'rgba(0, 230, 118, 0.1)',
                        borderWidth: 4,
                        fill: false,
                        tension: 0.4,
                        pointBackgroundColor: '#00E676',
                        pointBorderColor: '#FFFFFF',
                        pointBorderWidth: 3,
                        pointRadius: 8,
                        pointHoverRadius: 12
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            font: {
                                family: 'Inter',
                                size: 14,
                                weight: '600'
                            },
                            color: '#000000',
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#000000',
                        bodyColor: '#000000',
                        borderColor: '#FF69B4',
                        borderWidth: 2,
                        cornerRadius: 8,
                        titleFont: {
                            family: 'Inter',
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            family: 'Inter',
                            size: 12
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: 'rgba(255, 105, 180, 0.2)',
                            lineWidth: 1
                        },
                        ticks: {
                            color: '#000000',
                            font: {
                                family: 'Inter',
                                size: 12
                            }
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(255, 105, 180, 0.2)',
                            lineWidth: 1
                        },
                        ticks: {
                            color: '#000000',
                            font: {
                                family: 'Inter',
                                size: 12
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeInOutCubic'
                }
            }
        });
    }

    updateHourlyChart() {
        if (!this.hourlyChart) return;
        
        const temperatures = this.sampleData.hourly.map(item => 
            this.currentUnit === 'celsius' ? item.temp : Math.round(item.temp * 9/5 + 32)
        );
        
        this.hourlyChart.data.datasets[0].data = temperatures;
        this.hourlyChart.data.datasets[0].label = `Temperature (${this.currentUnit === 'celsius' ? '°C' : '°F'})`;
        this.hourlyChart.update('active');
    }

    updateDailyChart() {
        if (!this.dailyChart) return;
        
        const highs = this.sampleData.daily.map(item => 
            this.currentUnit === 'celsius' ? item.high : Math.round(item.high * 9/5 + 32)
        );
        const lows = this.sampleData.daily.map(item => 
            this.currentUnit === 'celsius' ? item.low : Math.round(item.low * 9/5 + 32)
        );
        
        this.dailyChart.data.datasets[0].data = highs;
        this.dailyChart.data.datasets[0].label = `High (${this.currentUnit === 'celsius' ? '°C' : '°F'})`;
        this.dailyChart.data.datasets[1].data = lows;
        this.dailyChart.data.datasets[1].label = `Low (${this.currentUnit === 'celsius' ? '°C' : '°F'})`;
        this.dailyChart.update('active');
    }

    initializeMap() {
        const mapContainer = document.getElementById('weatherMap');
        
        // Initialize map with smooth controls
        this.map = L.map('weatherMap', {
            zoomControl: true,
            scrollWheelZoom: true,
            doubleClickZoom: true,
            touchZoom: true,
            dragging: true,
            zoomAnimation: true,
            fadeAnimation: true
        }).setView([this.currentLocation.lat, this.currentLocation.lon], 10);
        
        // Add base tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            className: 'map-tiles'
        }).addTo(this.map);
        
        // Add current location marker with custom popup
        const locationMarker = L.marker([this.currentLocation.lat, this.currentLocation.lon])
            .addTo(this.map)
            .bindPopup(this.createWeatherPopup())
            .openPopup();
        
        // Setup weather layer controls
        this.setupWeatherLayers();
        
        // Add map styling with pink theme
        this.styleMap();
        
        // Animate map appearance
        setTimeout(() => {
            this.map.invalidateSize();
            // Smooth zoom animation on load
            this.map.setView([this.currentLocation.lat, this.currentLocation.lon], 10, {
                animate: true,
                duration: 1
            });
        }, 300);
    }

    createWeatherPopup() {
        return `
            <div style="font-family: 'Inter', sans-serif; text-align: center; padding: 12px; min-width: 200px;">
                <h4 style="color: #FF1744; margin: 0 0 12px 0; font-weight: 600;">${this.sampleData.current.location}</h4>
                <div style="display: flex; align-items: center; justify-content: center; gap: 12px; margin-bottom: 12px;">
                    <img src="https://openweathermap.org/img/wn/${this.sampleData.current.icon}@2x.png" 
                         style="width: 60px; height: 60px;" alt="Weather" loading="lazy">
                    <div style="text-align: left;">
                        <p style="margin: 0; font-size: 20px; font-weight: 700; color: #FF69B4;">
                            ${this.sampleData.current.temperature}°C
                        </p>
                        <p style="margin: 0; color: #424242; font-weight: 500;">
                            ${this.sampleData.current.condition}
                        </p>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 12px; color: #666;">
                    <div>Humidity: ${this.sampleData.current.humidity}%</div>
                    <div>Wind: ${this.sampleData.current.windSpeed} km/h</div>
                    <div>Pressure: ${this.sampleData.current.pressure} hPa</div>
                    <div>UV Index: ${this.sampleData.current.uvIndex}</div>
                </div>
            </div>
        `;
    }

    setupWeatherLayers() {
        const controls = document.querySelectorAll('.map-layer-btn');
        
        controls.forEach(control => {
            control.addEventListener('click', (e) => {
                const button = e.currentTarget;
                const layer = button.dataset.layer;
                
                // Remove active class from all controls
                controls.forEach(c => c.classList.remove('active'));
                
                // Add active class to clicked control with enhanced animation
                button.classList.add('active');
                button.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    button.style.transform = 'scale(1.02)';
                    setTimeout(() => {
                        button.style.transform = 'scale(1)';
                    }, 150);
                }, 100);
                
                this.toggleWeatherLayer(layer);
            });
        });
    }

    toggleWeatherLayer(layerType) {
        // Remove existing weather layers
        Object.keys(this.weatherLayers).forEach(key => {
            if (this.weatherLayers[key]) {
                this.map.removeLayer(this.weatherLayers[key]);
                delete this.weatherLayers[key];
            }
        });
        
        // Add new weather layer if API key is available
        if (this.apiKey !== 'demo_key_replace_with_real') {
            const layerUrl = this.getWeatherLayerUrl(layerType);
            if (layerUrl) {
                this.weatherLayers[layerType] = L.tileLayer(layerUrl, {
                    opacity: 0.6,
                    attribution: 'Weather data © OpenWeatherMap'
                }).addTo(this.map);
            }
        } else {
            // Show demo message for weather layers with Squid Game styling
            const popup = L.popup()
                .setLatLng([this.currentLocation.lat, this.currentLocation.lon])
                .setContent(`
                    <div style="text-align: center; font-family: 'Inter', sans-serif; padding: 16px;">
                        <h4 style="color: #FF69B4; margin: 0 0 12px 0; font-weight: 600;">
                            🗺️ ${layerType.charAt(0).toUpperCase() + layerType.slice(1)} Layer
                        </h4>
                        <p style="margin: 0; color: #666; font-size: 13px; line-height: 1.4;">
                            Live weather overlays will display here when connected to OpenWeatherMap API
                        </p>
                        <div style="margin-top: 8px; font-size: 11px; color: #FF1744;">
                            Replace the demo API key to enable real-time layers
                        </div>
                    </div>
                `)
                .openOn(this.map);
        }
    }

    getWeatherLayerUrl(layerType) {
        const baseUrl = 'https://tile.openweathermap.org/map/';
        const layerMap = {
            'clouds': 'clouds_new',
            'precipitation': 'precipitation_new',
            'temp': 'temp_new',
            'wind': 'wind_new'
        };
        
        const layer = layerMap[layerType];
        if (!layer) return null;
        
        return `${baseUrl}${layer}/{z}/{x}/{y}.png?appid=${this.apiKey}`;
    }

    styleMap() {
        // Add custom CSS for pink-themed map styling
        const mapElement = document.getElementById('weatherMap');
        mapElement.style.filter = 'saturate(1.1) contrast(1.05) hue-rotate(-5deg)';
    }

    updateLocationName(locationName) {
        const locationElement = document.getElementById('currentLocation');
        locationElement.style.opacity = '0.6';
        locationElement.style.transform = 'translateY(-5px)';
        
        setTimeout(() => {
            locationElement.textContent = locationName;
            locationElement.style.opacity = '1';
            locationElement.style.transform = 'translateY(0)';
        }, 200);
    }

    addToRecentSearches(locationName) {
        const cleanedName = locationName.trim();
        if (!this.recentSearches.includes(cleanedName)) {
            this.recentSearches.unshift(cleanedName);
            this.recentSearches = this.recentSearches.slice(0, 5);
            this.saveRecentSearches();
        }
    }

    getRecentSearches() {
        try {
            const searches = localStorage.getItem('weatherGame_recentSearches');
            return searches ? JSON.parse(searches) : [];
        } catch (e) {
            console.warn('Unable to load recent searches:', e);
            return [];
        }
    }

    saveRecentSearches() {
        try {
            localStorage.setItem('weatherGame_recentSearches', JSON.stringify(this.recentSearches));
        } catch (e) {
            console.warn('Unable to save recent searches:', e);
        }
    }

    showLoading(show, message = 'Loading...') {
        const overlay = document.getElementById('loadingOverlay');
        const loadingText = document.querySelector('.loading-text');
        
        if (show && !this.isLoading) {
            this.isLoading = true;
            loadingText.textContent = message;
            overlay.classList.remove('hidden');
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.style.opacity = '1';
            }, 10);
        } else if (!show && this.isLoading) {
            this.isLoading = false;
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.classList.add('hidden');
            }, 300);
        }
    }

    showError(message) {
        const modal = document.getElementById('errorModal');
        const errorMessage = document.getElementById('errorMessage');
        
        errorMessage.textContent = message;
        modal.classList.remove('hidden');
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }

    hideError() {
        const modal = document.getElementById('errorModal');
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }

    retryWeatherData() {
        this.hideError();
        this.clearInputError();
        
        // Try to reload current location data
        const currentInput = document.getElementById('citySearch').value.trim();
        if (currentInput) {
            this.searchLocation();
        } else {
            this.loadWeatherData();
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the Weather Game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherGame();
});

// Add global enhancements for smooth interactions
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth scrolling to all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add intersection observer for smooth animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -20px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all game cards for entrance animations
    setTimeout(() => {
        document.querySelectorAll('.game-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            observer.observe(card);
        });
    }, 100);
});