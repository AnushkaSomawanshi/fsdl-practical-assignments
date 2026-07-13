// Q-25: Bar Chart Data
const ctx = document.getElementById('myBarChart').getContext('2d');

const myBarChart = new Chart(ctx, {
    type: 'bar', // Type of chart
    data: {
        labels: ['Computer Science', 'IT', 'Mechanical', 'Civil', 'Electrical'],
        datasets: [{
            label: 'Number of Students',
            data: [120, 95, 80, 60, 75],
            backgroundColor: [
                '#2563eb',
                '#3b82f6',
                '#60a5fa',
                '#93c5fd',
                '#bfdbfe'
            ],
            borderColor: '#1e3a5f',
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});
