const secretCode =

localStorage.getItem("secretCode");

if (!secretCode) {

    window.location =

    "student_login.html";

}

let totalMarks = 0;

let subjectCount = 0;

db.collection("students")

.where("secretCode","==",secretCode)

.get()

.then((snapshot)=>{

    if(snapshot.empty){

        alert("Student not found");

        return;

    }

    const studentDoc =

    snapshot.docs[0];

    const studentId =

    studentDoc.id;

    const student =

    studentDoc.data();

    document.getElementById(

    "studentName").innerText =

    student.name;

    document.getElementById(

    "paymentStatus").innerText =

    student.paymentStatus || "unpaid";

    loadMarks(studentId);

    loadAttendance(studentId);

});

function loadMarks(studentId){

    db.collection("results")

    .where("studentId","==",studentId)

    .get()

    .then((snapshot)=>{

        let html = "";

        snapshot.forEach((doc)=>{

            const result =

            doc.data();

            html += `

            <tr>

                <td>${result.subject}</td>

                <td>${result.marks}</td>

            </tr>

            `;

            totalMarks +=

            Number(result.marks);

            subjectCount++;

        });

        document.getElementById(

        "marksTable").innerHTML =

        html;

        calculateLevel();

    });

}

function loadAttendance(studentId){

    db.collection("attendance")

    .where("studentId","==",studentId)

    .get()

    .then((snapshot)=>{

        let total = 0;

        let present = 0;

        snapshot.forEach((doc)=>{

            total++;

            if(

                doc.data().status

                === "present"

            ){

                present++;

            }

        });

        let percent = 0;

        if(total > 0){

            percent =

            Math.round(

            present * 100 / total

            );

        }

        document.getElementById(

        "attendancePercent")

        .innerText =

        percent + "% Present";

    });

}

function calculateLevel(){

    if(subjectCount === 0){

        document.getElementById(

        "level").innerText =

        "No Marks Yet";

        return;

    }

    const average =

    totalMarks / subjectCount;

    let level = "";

    if(average >= 90){

        level = "🥇 Excellent";

    }

    else if(average >= 75){

        level = "🥈 Very Good";

    }

    else if(average >= 60){

        level = "🥉 Good";

    }

    else{

        level = "⚠️ Needs Improvement";

    }

    document.getElementById(

    "level").innerText =

    level;

}

function logout(){

    localStorage.removeItem(

    "secretCode"

    );

    window.location =

    "student_login.html";

}