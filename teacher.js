let students = [];

const PASSWORD = "12345";
const ATTENDANCE_PASSWORD = "12345";

// 1. Load Students belonging to the Selected Class
function loadStudents() {
  const selectedClass = document.getElementById("classSelect").value;
  const studentSelect = document.getElementById("studentSelect");
  
  studentSelect.innerHTML = '<option value="">--select--</option>';
  students = []; // Reset local array track

  if (!selectedClass) return;

  db.collection("students")
    .where("class", "==", selectedClass)
    .get()
    .then((snapshot) => {
      snapshot.forEach((doc) => {
        const studentData = doc.data();
        // Save to global array for attendance loops
        students.push({ id: doc.id, name: studentData.name });

        // Populate HTML selection dropdown menu
        const option = document.createElement("option");
        option.value = doc.id;
        option.textContent = studentData.name;
        studentSelect.appendChild(option);
      });
    })
    .catch((error) => {
      console.error("Error loading students: ", error);
    });
}

// 2. Submit Marks, Attendance, and Payment Changes for a Single Selected Student
function submitAll() {
  const enteredPassword = document.getElementById("password")?.value;
  const studentId = document.getElementById("studentSelect").value;

  if (enteredPassword !== PASSWORD) {
    alert("Wrong password ❌");
    return;
  }

  if (!studentId) {
    alert("Please select a student first!");
    return;
  }

  // Gather individual marks from teacher.html form fields
  const subjects = {
    somaali: Number(document.getElementById("mark_math")?.value || 0),
    social: Number(document.getElementById("mark_geography")?.value || 0),
    english: Number(document.getElementById("mark_english")?.value || 0),
    hisaab: Number(document.getElementById("mark_history")?.value || 0),
    science: Number(document.getElementById("mark_science")?.value || 0)
  };

  const attendanceStatus = document.getElementById("status").value;
  const paymentStatus = document.getElementById("payment").value;

  const batch = db.batch();

  // Save each completed subject marks profile to 'results'
  Object.keys(subjects).forEach((sub) => {
    const newResultRef = db.collection("results").doc();
    batch.set(newResultRef, {
      studentId: studentId,
      subject: sub,
      marks: subjects[sub],
      type: "marks"
    });
  });

  // Save single instance attendance check
  const newAttendanceRef = db.collection("attendance").doc();
  batch.set(newAttendanceRef, {
    studentId: studentId,
    status: attendanceStatus,
    date: new Date().toISOString()
  });

  // Update base profile status details on 'students'
  const studentDocRef = db.collection("students").doc(studentId);
  batch.update(studentDocRef, {
    paymentStatus: paymentStatus
  });

  // Execute unified batch request to database
  batch.commit()
    .then(() => {
      alert("Saved Successfully ✔️");
    })
    .catch((error) => {
      alert("Error saving profiles: " + error.message);
    });
}

// 3. Save Roster-wide Attendance via Loop Matcher
function saveAttendance() {
  const enteredPassword = document.getElementById("attendancePassword")?.value;

  if (enteredPassword !== ATTENDANCE_PASSWORD) {
    alert("Wrong Password");
    return;
  }

  if (students.length === 0) {
    alert("No students loaded to mark attendance for!");
    return;
  }

  const batch = db.batch();

  students.forEach((student) => {
    const statusElement = document.getElementById(`att-${student.id}`);
    const currentStatus = statusElement ? statusElement.value : "absent";

    const newAttendanceRef = db.collection("attendance").doc();
    batch.set(newAttendanceRef, {
      studentId: student.id,
      status: currentStatus,
      date: new Date().toISOString()
    });
  });

  batch.commit()
    .then(() => {
      alert("Attendance Saved ✔️");
    })
    .catch((error) => {
      alert("Error saving attendance roster: " + error.message);
    });
}