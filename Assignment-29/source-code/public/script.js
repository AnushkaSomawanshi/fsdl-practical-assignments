// Q-29: Student Record System Frontend JS

// 1. Fetch and Display Students on Page Load
async function fetchStudents() {
  try {
    const res = await fetch('/api/students');
    const data = await res.json();
    
    const tbody = document.getElementById('studentList');
    tbody.innerHTML = '';
    
    data.forEach(student => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${student.name}</td>
        <td>${student.rollNo}</td>
        <td>${student.branch}</td>
      `;
      tbody.appendChild(tr);
    });
  } catch (error) {
    console.error("Error fetching students", error);
  }
}

// 2. Add New Student
async function addStudent() {
  const name = document.getElementById('name').value;
  const rollNo = document.getElementById('rollNo').value;
  const branch = document.getElementById('branch').value;
  
  if (!name || !rollNo || !branch) {
    alert('Please fill out all fields!');
    return;
  }
  
  try {
    const res = await fetch('/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, rollNo, branch })
    });
    
    const result = await res.json();
    if (res.ok) {
      alert(result.message);
      // Clear inputs
      document.getElementById('name').value = '';
      document.getElementById('rollNo').value = '';
      document.getElementById('branch').value = '';
      
      // Refresh table
      fetchStudents();
    } else {
      alert(result.error);
    }
  } catch (error) {
    console.error("Error adding student", error);
  }
}

// Initial fetch
window.onload = fetchStudents;
