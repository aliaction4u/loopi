

const A_password = "12345";
function login() {

             

            let email = document.getElementById("email").value;
            const enteredPassword =
             document.getElementById("password").value;

            if (!email  ||  !enteredPassword ){
          alert("Enter both email and password");
          return;
            }
          if (enteredPassword !== A_password){
            alert("wrong password");
            return;
          }
window.location.href = "teacher.html";
        }