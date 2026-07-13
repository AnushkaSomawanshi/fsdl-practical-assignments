// Q-27: Weather Dashboard Data
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// 1. Line Chart for Temperature
new Chart(document.getElementById('tempLineChart').getContext('2d'), {
    type: 'line',
    data: {
        labels: days,
        datasets: [{
            label: 'Temperature (°C)',
            data: [28, 30, 27, 26, 29, 32, 25],
            borderColor: '#ef4444',
            tension: 0.3,
            fill: false
        }]
    }
});

// 2. Bar Chart for Rainfall
new Chart(document.getElementById('rainBarChart').getContext('2d'), {
    type: 'bar',
    data: {
        labels: days,
        datasets: [{
            label: 'Rainfall (mm)',
            data: [10, 0, 5, 20, 0, 0, 15],
            backgroundColor: '#3b82f6'
        }]
    }
});

// 3. Pie Chart for Wind Directions over the week
new Chart(document.getElementById('windPieChart').getContext('2d'), {
    type: 'pie',
    data: {
        labels: ['North', 'East', 'South', 'West'],
        datasets: [{
            data: [2, 3, 1, 1], // Number of days the wind blew in this direction predominantly
            backgroundColor: ['#f59e0b', '#10b981', '#8b5cf6', '#ec4899']
        }]
    }
});
