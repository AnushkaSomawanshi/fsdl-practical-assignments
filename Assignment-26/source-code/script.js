// Q-26: Pie Chart Data
const ctx = document.getElementById('myPieChart').getContext('2d');

const myPieChart = new Chart(ctx, {
    type: 'pie', // Doughnut can also be used by changing this to 'doughnut'
    data: {
        labels: ['Present', 'Absent', 'Leave'],
        datasets: [{
            data: [45, 8, 5],
            backgroundColor: [
                '#16a34a', // Green
                '#dc2626', // Red
                '#f59e0b'  // Yellow
            ],
            borderColor: '#ffffff',
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
            }
        }
    }
});
