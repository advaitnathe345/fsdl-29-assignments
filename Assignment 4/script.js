// Mock Weather Data for Different Cities
const weatherData = {
    newyork: {
        name: "New York, USA",
        temp: "24°C",
        humidity: "65%",
        wind: "12 km/h",
        chartData: {
            temp: [18, 20, 24, 22, 19, 21, 25],
            precip: [10, 20, 50, 30, 10, 0, 5],
            conditions: [60, 30, 10] // Clear, Cloudy, Rain
        }
    },
    london: {
        name: "London, UK",
        temp: "15°C",
        humidity: "82%",
        wind: "18 km/h",
        chartData: {
            temp: [12, 14, 15, 13, 11, 14, 16],
            precip: [40, 60, 80, 50, 30, 40, 20],
            conditions: [20, 50, 30]
        }
    },
    tokyo: {
        name: "Tokyo, Japan",
        temp: "28°C",
        humidity: "55%",
        wind: "8 km/h",
        chartData: {
            temp: [22, 25, 28, 27, 24, 26, 29],
            precip: [0, 5, 10, 0, 0, 20, 10],
            conditions: [70, 20, 10]
        }
    },
    sydney: {
        name: "Sydney, AUS",
        temp: "22°C",
        humidity: "60%",
        wind: "15 km/h",
        chartData: {
            temp: [20, 21, 22, 24, 26, 25, 23],
            precip: [5, 10, 0, 0, 15, 20, 5],
            conditions: [80, 15, 5]
        }
    }
};

// Set Current Date
document.getElementById('currentDate').innerText = new Date().toLocaleDateString('en-GB', { 
    weekday: 'long', day: 'numeric', month: 'short' 
});

// Chart Instances
let tempChartInstance = null;
let precipChartInstance = null;
let conditionsChartInstance = null;

// Global Chart configuration defaults for glass theme
Chart.defaults.color = '#94a3b8';
Chart.defaults.font.family = "'Outfit', sans-serif";
Chart.defaults.scale.grid.color = 'rgba(255, 255, 255, 0.05)';

const initCharts = (cityKey) => {
    const data = weatherData[cityKey].chartData;
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    // 1. Temperature Line Chart
    const tempCtx = document.getElementById('tempChart').getContext('2d');
    
    // Gradient for Line Chart
    let gradientTemp = tempCtx.createLinearGradient(0, 0, 0, 400);
    gradientTemp.addColorStop(0, 'rgba(56, 189, 248, 0.5)');
    gradientTemp.addColorStop(1, 'rgba(56, 189, 248, 0.0)');

    if (tempChartInstance) tempChartInstance.destroy();
    tempChartInstance = new Chart(tempCtx, {
        type: 'line',
        data: {
            labels: days,
            datasets: [{
                label: 'Temperature (°C)',
                data: data.temp,
                borderColor: '#38bdf8',
                backgroundColor: gradientTemp,
                borderWidth: 3,
                pointBackgroundColor: '#1e1b4b',
                pointBorderColor: '#38bdf8',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 10,
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1
                }
            },
            scales: {
                y: { beginAtZero: false, suggestedMin: Math.min(...data.temp) - 5 }
            }
        }
    });

    // 2. Precipitation Bar Chart
    const precipCtx = document.getElementById('precipChart').getContext('2d');
    if (precipChartInstance) precipChartInstance.destroy();
    precipChartInstance = new Chart(precipCtx, {
        type: 'bar',
        data: {
            labels: days,
            datasets: [{
                label: 'Precipitation (%)',
                data: data.precip,
                backgroundColor: 'rgba(192, 132, 252, 0.8)',
                borderRadius: 6,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, max: 100 }
            }
        }
    });

    // 3. Conditions Doughnut Chart
    const conditionsCtx = document.getElementById('conditionsChart').getContext('2d');
    if (conditionsChartInstance) conditionsChartInstance.destroy();
    conditionsChartInstance = new Chart(conditionsCtx, {
        type: 'doughnut',
        data: {
            labels: ['Sunny/Clear', 'Cloudy', 'Rain'],
            datasets: [{
                data: data.conditions,
                backgroundColor: [
                    '#fbbf24', // Yellow
                    '#94a3b8', // Gray
                    '#38bdf8'  // Blue
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { padding: 20, usePointStyle: true }
                }
            }
        }
    });
};

// Update DOM elements
const updateDashboard = (cityKey) => {
    const city = weatherData[cityKey];
    
    // Update Text
    document.getElementById('cityName').innerText = city.name;
    document.getElementById('currentTemp').innerText = city.temp;
    document.getElementById('currentHumidity').innerText = city.humidity;
    document.getElementById('currentWind').innerText = city.wind;

    // Update Charts
    initCharts(cityKey);
};

// Event Listeners for City Selection
document.querySelectorAll('.city-selector li').forEach(item => {
    item.addEventListener('click', (e) => {
        // Remove active class from all
        document.querySelectorAll('.city-selector li').forEach(li => li.classList.remove('active'));
        
        // Add active class to clicked
        e.target.classList.add('active');
        
        // Update Dashboard
        const cityKey = e.target.getAttribute('data-city');
        updateDashboard(cityKey);
    });
});

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    updateDashboard('newyork');
});
