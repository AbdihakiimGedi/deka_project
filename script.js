let students = [];

const studentForm = document.getElementById('studentForm');
const studentTable = document.getElementById('studentTable').getElementsByTagName('tbody')[0];
const messageDiv = document.getElementById('message');

studentForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const studentId = document.getElementById('studentId').value.trim();
    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const studentClass = document.getElementById('class').value.trim();
    const department = document.getElementById('department').value.trim();
    const math = Number(document.getElementById('math').value);
    const english = Number(document.getElementById('english').value);
    const science = Number(document.getElementById('science').value);
    const studentIndex = document.getElementById('studentIndex').value;

    // Input validation
    if(!studentId || !fullName || !phone || !studentClass || !department || isNaN(math) || isNaN(english) || isNaN(science)) {
        showMessage('Please fill all fields correctly.', 'red');
        return;
    }

    if(math < 0 || math > 100 || english < 0 || english > 100 || science < 0 || science > 100) {
        showMessage('Grades must be between 0 and 100.', 'red');
        return;
    }

    const studentData = { studentId, fullName, phone, studentClass, department, math, english, science };

    if(studentIndex === '') {
        // Add new student
        students.push(studentData);
        showMessage('Student added successfully!', 'green');
    } else {
        // Update existing student
        students[studentIndex] = studentData;
        document.getElementById('studentIndex').value = '';
        showMessage('Student updated successfully!', 'green');
    }

    studentForm.reset();
    renderTable();
});

function renderTable() {
    studentTable.innerHTML = '';
    students.forEach((student, index) => {
        const row = studentTable.insertRow();
        const avg = ((student.math + student.english + student.science) / 3).toFixed(2);

        row.insertCell(0).innerText = index + 1;
        row.insertCell(1).innerText = student.studentId;
        row.insertCell(2).innerText = student.fullName;
        row.insertCell(3).innerText = student.phone;
        row.insertCell(4).innerText = student.studentClass;
        row.insertCell(5).innerText = student.department;
        row.insertCell(6).innerText = student.math;
        row.insertCell(7).innerText = student.english;
        row.insertCell(8).innerText = student.science;
        row.insertCell(9).innerText = avg;
        row.insertCell(10).innerHTML = `
            <button class="edit" onclick="editStudent(${index})">Edit</button>
            <button class="delete" onclick="deleteStudent(${index})">Delete</button>
        `;
    });
}

function editStudent(index) {
    const student = students[index];
    document.getElementById('studentId').value = student.studentId;
    document.getElementById('fullName').value = student.fullName;
    document.getElementById('phone').value = student.phone;
    document.getElementById('class').value = student.studentClass;
    document.getElementById('department').value = student.department;
    document.getElementById('math').value = student.math;
    document.getElementById('english').value = student.english;
    document.getElementById('science').value = student.science;
    document.getElementById('studentIndex').value = index;
}

function deleteStudent(index) {
    if(confirm('Are you sure you want to delete this student?')) {
        students.splice(index, 1);
        renderTable();
        showMessage('Student deleted successfully!', 'green');
    }
}

function showMessage(msg, color) {
    messageDiv.innerText = msg;
    messageDiv.style.color = color;
    setTimeout(() => {
        messageDiv.innerText = '';
    }, 3000);
}
