let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;
let currentPage = 1;
const perPage = 5;

function saveStudent() {
  let name = document.getElementById("name").value;
  let prn = document.getElementById("prn").value;
  let dept = document.getElementById("department").value;

  if (!name || !prn || !dept) {
    alert("Fill all fields");
    return;
  }

  let student = {
    name,
    prn,
    dept,
    attendance: Math.floor(Math.random() * 101)
  };

  if (editIndex === -1) {
    students.push(student);
  } else {
    students[editIndex] = student;
    editIndex = -1;
  }

  localStorage.setItem("students", JSON.stringify(students));
  clearForm();
  displayStudents();
  updateSummary();
}

function displayStudents() {
  let table = document.getElementById("studentTable");
  table.innerHTML = "";

  let start = (currentPage - 1) * perPage;
  let end = start + perPage;
  let pageStudents = students.slice(start, end);

  pageStudents.forEach((s, i) => {
    table.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.prn}</td>
        <td>${s.dept}</td>
        <td>${s.attendance}%</td>
        <td>
          <button onclick="editStudent(${start+i})">Edit</button>
          <button onclick="deleteStudent(${start+i})">Delete</button>
        </td>
      </tr>
    `;
  });

  setupPagination();
}

function setupPagination() {
  let pages = Math.ceil(students.length / perPage);
  let div = document.getElementById("pagination");
  div.innerHTML = "";

  for (let i = 1; i <= pages; i++) {
    div.innerHTML += `<button onclick="changePage(${i})">${i}</button>`;
  }
}

function changePage(p) {
  currentPage = p;
  displayStudents();
}

function deleteStudent(i) {
  students.splice(i,1);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
  updateSummary();
}

function editStudent(i) {
  let s = students[i];
  document.getElementById("name").value = s.name;
  document.getElementById("prn").value = s.prn;
  document.getElementById("department").value = s.dept;
  editIndex = i;
}

function searchStudent() {
  let val = document.getElementById("search").value.toLowerCase();
  let filtered = students.filter(s =>
    s.name.toLowerCase().includes(val) ||
    s.prn.toLowerCase().includes(val) ||
    s.dept.toLowerCase().includes(val)
  );

  let table = document.getElementById("studentTable");
  table.innerHTML = "";

  filtered.forEach(s => {
    table.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.prn}</td>
        <td>${s.dept}</td>
        <td>${s.attendance}%</td>
        <td></td>
      </tr>
    `;
  });
}

function updateSummary() {
  document.getElementById("totalStudents").innerText = students.length;

  if (students.length === 0) return;

  let attendanceArr = students.map(s => s.attendance);
  let avg = attendanceArr.reduce((a,b)=>a+b,0)/students.length;
  document.getElementById("avgAttendance").innerText = avg.toFixed(1)+"%";
  document.getElementById("maxAttendance").innerText = Math.max(...attendanceArr)+"%";
  document.getElementById("minAttendance").innerText = Math.min(...attendanceArr)+"%";
}

function exportToExcel() {
  let csv = "Name,PRN,Department,Attendance\n";
  students.forEach(s => {
    csv += `${s.name},${s.prn},${s.dept},${s.attendance}%\n`;
  });

  let blob = new Blob([csv], {type:"text/csv"});
  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "students.csv";
  a.click();
}

function clearForm() {
  document.getElementById("name").value="";
  document.getElementById("prn").value="";
  document.getElementById("department").value="";
}

window.onload = function() {
  displayStudents();
  updateSummary();
};