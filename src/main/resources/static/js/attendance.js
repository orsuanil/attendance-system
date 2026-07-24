const STUDENT_API = "http://localhost:8081/students";
const ATTENDANCE_API = "http://localhost:8081/attendance";

async function loadStudents() {

    const response = await fetch(STUDENT_API);
    const students = await response.json();

    const table = document.getElementById("studentAttendanceTable");
    table.innerHTML = "";

    students.forEach(student => {

        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.rollNo}</td>
                <td>${student.name}</td>

                <td>
                    <select id="status${student.id}">
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                    </select>
                </td>

                <td>
                    <button onclick="markAttendance(${student.id}, '${student.name}')">
                        Save
                    </button>
                </td>

            </tr>
        `;

    });

}

async function markAttendance(studentId, studentName) {

    console.log("Save button clicked", studentId, studentName);

    const attendance = {

        studentId: studentId,
        studentName: studentName,
        date: new Date().toISOString().split("T")[0],
        status: document.getElementById("status" + studentId).value

    };

    try {

        const response = await fetch(ATTENDANCE_API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(attendance)

        });

        if (response.ok) {

            alert("Attendance Saved Successfully!");

            loadAttendance();

        } else {

            const message = await response.text();
            alert(message);

        }

    } catch (error) {

        console.error(error);
        alert("Unable to connect to the server.");

    }

}

async function loadAttendance() {

    const response = await fetch(ATTENDANCE_API);
    const attendance = await response.json();

    const table = document.getElementById("attendanceTable");
    table.innerHTML = "";

    attendance.forEach(record => {

        table.innerHTML += `
            <tr>

                <td>${record.id}</td>
                <td>${record.studentName}</td>
                <td>${record.date}</td>
                <td>${record.status}</td>

                <td>
                    <button onclick="deleteAttendance(${record.id})">
                        Delete
                    </button>
                </td>

            </tr>
        `;

    });

}

async function deleteAttendance(id) {

    const response = await fetch(ATTENDANCE_API + "/" + id, {

        method: "DELETE"

    });

    if (response.ok) {

        loadAttendance();

    } else {

        alert("Unable to delete attendance.");

    }

}

loadStudents();
loadAttendance();