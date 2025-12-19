
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const gradeInput = document.getElementById("grade");
const table = document.getElementById("studentTable");
const averageDisplay = document.getElementById("average");
const error = document.getElementById("error");

let students = JSON.parse(localStorage.getItem("students")) || [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const grade = Number(gradeInput.value);

  // Validation
  if (name === "") {
    error.textContent = "Student name cannot be empty";
    return;
  }

  if (isNaN(grade) || grade < 0 || grade > 100) {
    error.textContent = "Grade must be between 0 and 100";
    return;
  }

  error.textContent = "";

  const student = {
    id: Date.now(),
    name: name,
    grade: grade
  };
  students.push(student);
  saveAndRender();

  form.reset();
});

function deleteStudent(id) {
  students = students.filter(function (student) {
    return student.id !== id;
  });

  saveAndRender();
}

function calculateAverage() {
  if (students.length === 0) {
    return 0;
  }

  let total = 0;

  students.forEach(function (student) {
    total += student.grade;
  });

  return (total / students.length).toFixed(2);
}

function renderStudents() {
  table.innerHTML = "";

  const average = calculateAverage();
  averageDisplay.textContent = average;

  students.forEach(function (student) {
 
    const row = document.createElement("tr");

    if (student.grade > average) {
      row.classList.add("above-average");
    }

    const nameTd = document.createElement("td");
    nameTd.textContent = student.name;

    const gradeTd = document.createElement("td");
    gradeTd.textContent = student.grade;


    const actionTd = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
      deleteStudent(student.id);
    });

    actionTd.appendChild(deleteBtn);

    row.appendChild(nameTd);
    row.appendChild(gradeTd);
    row.appendChild(actionTd);

    table.appendChild(row);
  });
}

function saveAndRender() {
  localStorage.setItem("students", JSON.stringify(students));
  renderStudents();
}

renderStudents();
