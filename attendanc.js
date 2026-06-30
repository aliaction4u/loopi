
 const attendanceMap = {};

function toggleAttendance(studentId){

  const card =

    document.getElementById(

      "student-" + studentId

    );

  if(card.classList.contains("absent")){

    card.classList.remove("absent");

    attendanceMap[studentId] = "present";

  }else{

    card.classList.add("absent");

    attendanceMap[studentId] = "absent";

  }

}





let students = [];
const PASSWORD = "12345";
const ATTENDANCE_PASSWORD = "12345";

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
    

  <div

    class="student-card"

    id="student-${doc.id}"

    onclick="toggleAttendance('${doc.id}')"

  >

    ${student.name}

  </div>

`;
attendanceMap[doc.id] = "present";

      });
    });
}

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
      date: document.getElementById("attendanceDate").value
    });
  });
  batch.commit()
    .then(() => {
      alert("Attendance Saved ✔️");
      location.reload();
      document.getElementById("studentsContainer").innerHTML = "";
         document.getElementById("attendancePassword").value = "";
    })
    .catch((error) => {
      alert("Error saving attendance roster: " + error.message);
    });
}