// Q-28: Student Analytics
// 1. Bar Chart for subject marks
new Chart(document.getElementById('marksChart').getContext('2d'), {
    type: 'bar',
    data: {
        labels: ['Maths', 'Physics', 'Chem', 'English', 'Computer'],
        datasets: [{
            label: 'Marks Obtained',
            data: [85, 78, 88, 92, 95],
            backgroundColor: '#2563eb'
        }]
    },
    options: {
        scales: { y: { beginAtZero: true, max: 100 } }
    }
});

// 2. Line Chart for progress across tests
new Chart(document.getElementById('progressChart').getContext('2d'), {
    type: 'line',
    data: {
        labels: ['Unit Test 1', 'Mid Term', 'Unit Test 2', 'Finals'],
        datasets: [{
            label: 'Overall Percentage',
            data: [75, 82, 80, 88],
            borderColor: '#16a34a',
            tension: 0.1,
            fill: false
        }]
    },
    options: {
        scales: { y: { beginAtZero: true, max: 100 } }
    }
});

// 3. Doughnut Chart for attendance
new Chart(document.getElementById('attendanceChart').getContext('2d'), {
    type: 'doughnut',
    data: {
        labels: ['Attended', 'Missed'],
        datasets: [{
            data: [180, 20], // Days out of 200
            backgroundColor: ['#22c55e', '#ef4444']
        }]
    }
});
