document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    let nameErr = document.getElementById("nameError");
    let emailErr = document.getElementById("emailError");
    let passErr = document.getElementById("passwordError");
    nameErr.innerText = "";
    emailErr.innerText = "";
    passErr.innerText = "";

    let valid = true;
    let usernamePattern = /^[A-Za-z]/;
    if (name === "") {
        nameErr.innerText = "Username is required";
        valid = false;
    } 
    else if (!usernamePattern.test(name)) {
        nameErr.innerText = "Username must start with an alphabet";
        valid = false;
    }
    let emailPattern = /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com)$/;
    if (email === "") {
        emailErr.innerText = "Email is required";
        valid = false;
    } 
    else if (!emailPattern.test(email)) {
        emailErr.innerText = "Enter Email in proper format.";
        valid = false;
    }

    let uppercasePattern = /[A-Z]/;
    if (password.length < 8) {
        passErr.innerText = "Password must be at least 8 characters";
        valid = false;
    } 
    else if (!uppercasePattern.test(password)) {
        passErr.innerText = "Password must contain at least one uppercase letter";
        valid = false;
    }

    if (valid) {
        alert("Login Successful ✅");
    }
});
