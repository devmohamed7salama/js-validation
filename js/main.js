// validation for register page 



function validate() {

    var user = document.getElementById("user").value;

    var email = document.getElementById("email").value;

    var pass = document.getElementById("pass").value;

    var confirm = document.getElementById("confirm").value;

    var result = document.getElementById("result");

    result.setAttribute("class", "bg-danger p-2 text-center text-light")

    if (user == "" && email == "" && pass == "" && confirm == "") {

        result.innerHTML = "Enter data in form"
        return false;

    } else if (user.length < 5 || user.length > 15) {

        result.innerHTML = "Enter 5-15 carcter in username"
        return false;

    } else if (email.indexOf("@", 3) == -1 || email.indexOf(".com") == -1) {
        result.innerHTML = "Enter valid E-mail"
        return false;
    } else if (pass.length < 8) {
        result.innerHTML = "Week password"
        return false;
    } else if (pass != confirm) {
        result.innerHTML = "unmatched password"
        return false;
    }

}

// for created page 




