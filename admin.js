function addStudent() {
    const name = document.getElementById("name").value.trim();
    // FIXED: Targets the exact id="class" from your HTML file cleanly
    const studentClass = document.getElementById("class").value; 
    const secretCode = document.getElementById("secretCode").value.trim();

    if (!name || !secretCode) {
        alert("Please fill out all student fields!");
        return;
    }

    db.collection("students").add({
        name: name,
        class: studentClass,
        secretCode: secretCode,
        paymentStatus: "unpaid",
        // FIXED: Replaced the broken bracket reference with valid properties
        attendanceStatus: [], 
        createdAt: new Date()
    })
    .then(() => {
        alert("Student Added Successfully ✔️");
        document.getElementById("name").value = "";
        document.getElementById("secretCode").value = "";
    })
    .catch((error) => {
        alert("Firebase error: " + error.message);
    });
}