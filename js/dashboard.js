const STUDENT_API = "http://localhost:8081/students";
const ATTENDANCE_API = "http://localhost:8081/attendance";

async function loadDashboard(){

    const studentResponse = await fetch(STUDENT_API);
    const students = await studentResponse.json();

    document.getElementById("totalStudents").innerText = students.length;

    const attendanceResponse = await fetch(ATTENDANCE_API);
    const attendance = await attendanceResponse.json();

    const today = new Date().toISOString().split("T")[0];

    let present = 0;
    let absent = 0;

    attendance.forEach(record=>{

        if(record.date===today){

            if(record.status==="Present")
                present++;
            else
                absent++;

        }

    });

    document.getElementById("presentToday").innerText=present;
    document.getElementById("absentToday").innerText=absent;

    const ctx=document.getElementById("attendanceChart");

    new Chart(ctx,{

        type:"pie",

        data:{

            labels:["Present","Absent"],

            datasets:[{

                data:[present,absent],

                backgroundColor:[
                    "#2ecc71",
                    "#e74c3c"
                ]

            }]

        }

    });

}

loadDashboard();