let students = [];

function loadAttendanceClass() {

  const selectedClass =

    document.getElementById("classSelect").value;

  const container =

    document.getElementById("studentsContainer");

  container.innerHTML = "";

  students = [];

  db.collection("students")

    .where("class", "==", selectedClass)

    .get()

    .then(snapshot => {

      snapshot.forEach(doc => {

        const student = doc.data();

        students.push({

          id: doc.id,

          name: student.name

        });

        container.innerHTML += `

          <div class="card">

            <strong>${student.name}</strong>

            <select id="att-${doc.id}">

              <option value="present">Present</option>

              <option value="absent">Absent</option>

            </select>

          </div>

        `;

      });

    });

}