let totalClasses = 10;
let students = [];

function generateQR() {
    document.getElementById("qrcode").innerHTML = "";
    new QRCode(document.getElementById("qrcode"), {
        text: "DeogiriClass123",
        width: 150,
        height: 150
    });
}

function markAttendance() {
    let name = document.getElementById("studentName").value;
    if (!name) {
        alert("Enter student name");
        return;
    }

    let attendanceCount = Math.floor(Math.random() * 10) + 1;
    let percentage = (attendanceCount / totalClasses) * 100;
    let internalMarks = calculateInternalMarks(percentage);

    students.push({ name, percentage, internalMarks });

    updateTable();
    updateDefaulters();
}

function calculateInternalMarks(percentage) {
    if (percentage >= 90) return 10;
    if (percentage >= 75) return 8;
    if (percentage >= 60) return 6;
    return 4;
}

function updateTable() {
    let table = document.getElementById("attendanceTable");

    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Percentage</th>
            <th>Internal Marks</th>
        </tr>
    `;

    students.forEach(student => {
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>Present</td>
                <td>${student.percentage.toFixed(2)}%</td>
                <td>${student.internalMarks}</td>
            </tr>
        `;
    });
}

function updateDefaulters() {
    let list = document.getElementById("defaulterList");
    list.innerHTML = "";

    students.forEach(student => {
        if (student.percentage < 75) {
            list.innerHTML += `<li>${student.name} - ${student.percentage.toFixed(2)}%</li>`;
        }
    });
}

function exportCSV() {
    let csv = "Name,Percentage,Internal Marks\n";

    students.forEach(student => {
        csv += `${student.name},${student.percentage},${student.internalMarks}\n`;
    });

    let blob = new Blob([csv], { type: "text/csv" });
    let url = window.URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "attendance.csv";
    a.click();
}

function startCamera() {
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            document.getElementById("video").srcObject = stream;
        })
        .catch(err => {
            alert("Camera access denied");
        });
}