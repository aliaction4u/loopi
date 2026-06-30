function loadAttendanceHistory() {
  
    const selectedDate = document.getElementById("attendanceDate").value;

    container.innerHTML = "";
    db.collection("attendance").get().then(snapshot => {
        snapshot.forEach(att => {
            const data = att.data();
            const attendanceDate = data.date; 
            if (data.class === selectedClass && attendanceDate === selectedDate) {
                container.innerHTML += `
                    <div class="card">
                        <b>${data.studentName}</b><br>
                        Secret Code: ${data.secretCode}<br>
                        Status: ${data.status}
                    </div>
                `;
            }
        });
    }).catch(error => {
        console.error("Error loading attendance: ", error);
    });
}
function loadProfileStudents() {
    const selectedClass =
        document.getElementById("profileClass").value;
    const select =
        document.getElementById("profileStudent");
    select.innerHTML =
        '<option value="">Select Student</option>';
    db.collection("students")
        .where("class","==",selectedClass)
        .get()
        .then(snapshot => {
            snapshot.forEach(doc => {
                const student = doc.data();
                select.innerHTML += `
                    <option value="${doc.id}">
                        ${student.name}
                    </option>
                `;
            });

        });
}
function viewStudentProfile() {

    const studentId =

        document.getElementById("profileStudent").value;

    const container =

        document.getElementById("studentProfile");

    container.innerHTML = "";

    db.collection("students")

        .doc(studentId)

        .get()

        .then(doc => {

            const student = doc.data();

            container.innerHTML += `

                <div class="card">

                    <h3>${student.name}</h3>

                    <p>Secret Code:

                    ${student.secretCode}</p>

                    <p>Class:

                    ${student.class}</p>

                    <p>Payment:

                    ${student.paymentStatus}</p>

                </div>

            `;

        });

}

function loadDeleteStudents() {
    const selectedClass =
        document.getElementById("deleteClass").value;
    const select =
        document.getElementById("deleteStudent");
    select.innerHTML =
        '<option value="">Select Student</option>';
    db.collection("students")
        .where("class","==",selectedClass)
        .get()
        .then(snapshot => {
            snapshot.forEach(doc => {
                const student = doc.data();
                select.innerHTML += `
                    <option value="${doc.id}">
                        ${student.name}
                    </option>
                `;
            });
        });
}
function deleteStudent() {
    const studentId =
        document.getElementById("deleteStudent").value;
    if (!studentId) {
        alert("Select Student");
        return;
    }
    if (!confirm("Delete this student?")) {
        return;
    }
    db.collection("students")
        .doc(studentId)
        .delete()
        .then(() => {
            alert("Student Deleted ✅");
            location.reload();
        });
        
}