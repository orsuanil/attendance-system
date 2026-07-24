const ATTENDANCE_API = "http://localhost:8081/attendance";

let attendanceData = [];

async function loadReports() {

    const response = await fetch(ATTENDANCE_API);
    attendanceData = await response.json();

    displayReports(attendanceData);

}

async function displayReports(records) {

    const table = document.getElementById("reportTable");
    table.innerHTML = "";

    let present = 0;
    let absent = 0;

    for (const record of records) {

        if (record.status === "Present")
            present++;
        else
            absent++;

        table.innerHTML += `
        <tr>

            <td>${record.id}</td>
            <td>${record.studentName}</td>
            <td>${record.date}</td>
            <td>${record.status}</td>
            <td id="percent${record.studentId}">Loading...</td>

        </tr>
        `;

        const response = await fetch(
            ATTENDANCE_API + "/percentage/" + record.studentId
        );

        const percentage = await response.json();

        document.getElementById("percent" + record.studentId).innerText =
            percentage.toFixed(2) + "%";
    }

    document.getElementById("totalRecords").innerText = records.length;
    document.getElementById("presentCount").innerText = present;
    document.getElementById("absentCount").innerText = absent;

}

function filterReports() {

    const name = document.getElementById("searchName").value.toLowerCase();
    const date = document.getElementById("searchDate").value;

    const filtered = attendanceData.filter(record => {

        const nameMatch = record.studentName.toLowerCase().includes(name);
        const dateMatch = date === "" || record.date === date;

        return nameMatch && dateMatch;

    });

    displayReports(filtered);

}

loadReports();