function loadStudents() {
  const selectedClass = document.getElementById("classSelect").value;
  const studentSelect = document.getElementById("studentSelect");

  studentSelect.innerHTML = '<option value="">Select Student</option>';

  db.collection("students")
    .where("class", "==", selectedClass)
    .get()
    .then((snapshot) => {
      snapshot.forEach((doc) => {
        const student = doc.data();
        studentSelect.innerHTML += `
          <option value="${doc.id}">
            ${student.name}
          </option>
        `;
      });
    })
    .catch((error) => {
      alert(error.message);
    });
}

function submitAll() {
  const PASSWORD = "12345";
  const ATTENDANCE_PASSWORD = "12345";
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

  const subjects = {
    somaali: Number(document.getElementById("mark_math")?.value || 0),
    social: Number(document.getElementById("mark_geography")?.value || 0),
    english: Number(document.getElementById("mark_english")?.value || 0),
    hisaab: Number(document.getElementById("mark_history")?.value || 0),
    science: Number(document.getElementById("mark_science")?.value || 0)
  };

  const attendanceStatus = document.getElementById("status").value;
  const paymentStatus = document.getElementById("payment").value;

  // 1. First, find all previous marks documents for this specific student
  db.collection("results")
    .where("studentId", "==", studentId)
    .get()
    .then((snapshot) => {
      const batch = db.batch();

      // 2. Add a delete operation to the batch for every old mark document found
      snapshot.forEach((doc) => {
        batch.delete(doc.ref);
      });

      // 3. Add the new marks to the batch
      Object.keys(subjects).forEach((sub) => {
        const newResultRef = db.collection("results").doc();
        batch.set(newResultRef, {
          studentId: studentId,
          subject: sub,
          marks: subjects[sub],
          type: "marks"
        });
      });

      // 4. Add attendance update to the batch
      const newAttendanceRef = db.collection("attendance").doc();
      batch.set(newAttendanceRef, {
        studentId: studentId,
        status: attendanceStatus,
        date: new Date().toISOString()
      });

      // 5. Add student profile/payment status update to the batch
      const studentDocRef = db.collection("students").doc(studentId);
      batch.update(studentDocRef, {
        paymentStatus: paymentStatus
      });

      // 6. Commit the entire batch sequence together
      return batch.commit();
    })
    .then(() => {
      alert("Saved Successfully ✔️");
      location.reload();
    })
    .catch((error) => {
      alert("Error saving profiles: " + error.message);
    });
}