const API = "http://localhost:8081/students";

let editingId = null;

// Load Students
async function loadStudents() {

    const response = await fetch(API);
    const students = await response.json();

    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach(student => {

        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.rollNo}</td>
            <td>${student.name}</td>
            <td>${student.department}</td>
            <td>${student.year}</td>
            <td>${student.section}</td>

            <td>
                <button onclick="editStudent(
                    ${student.id},
                    '${student.rollNo}',
                    '${student.name}',
                    '${student.department}',
                    ${student.year},
                    '${student.section}'
                )">
                    Edit
                </button>

                <button onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

}

// Edit Student
function editStudent(id, rollNo, name, department, year, section) {

    editingId = id;

    document.getElementById("rollNo").value = rollNo;
    document.getElementById("name").value = name;
    document.getElementById("department").value = department;
    document.getElementById("year").value = year;
    document.getElementById("section").value = section;

    document.querySelector(".form button").innerText = "Update Student";

}

// Add / Update Student
async function addStudent() {

    const student = {

        rollNo: document.getElementById("rollNo").value,
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        year: parseInt(document.getElementById("year").value),
        section: document.getElementById("section").value

    };

    const url = editingId ? API + "/" + editingId : API;
    const method = editingId ? "PUT" : "POST";

    await fetch(url, {

        method: method,

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(student)

    });

    await loadStudents();

    editingId = null;

    document.getElementById("rollNo").value = "";
    document.getElementById("name").value = "";
    document.getElementById("department").value = "";
    document.getElementById("year").value = "";
    document.getElementById("section").value = "";

    document.querySelector(".form button").innerText = "Add Student";

}

// Delete Student
async function deleteStudent(id) {

    await fetch(API + "/" + id, {

        method: "DELETE"

    });

    loadStudents();

}

// Initial Load
loadStudents();