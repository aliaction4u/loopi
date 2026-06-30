function studentLogin() {

    const code =

    document.getElementById("secretCode")

    .value

    .trim();

    if (!code) {

        alert("Enter Secret Code");

        return;

    }

    db.collection("students")

    .where("secretCode", "==", code)

    .get()

    .then((snapshot) => {

        if (snapshot.empty) {

            alert("Wrong Secret Code");

            return;

        }

        localStorage.setItem(

            "secretCode",

            code

        );

        window.location =

        "student.html";

    })

    .catch((error) => {

        alert(error.message);

    });

}