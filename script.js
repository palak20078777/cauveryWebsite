function signup() {
    let email = document.getElementById("signupEmail").value;
    let pass = document.getElementById("signupPass").value;
    let confirm = document.getElementById("confirmPass").value;

    if (email === "" || pass === "" || confirm === "") {
        alert("Please fill all fields");
        return;
    }

    if (pass !== confirm) {
        alert("Passwords do not match");
        return;
    }

    localStorage.setItem("user", JSON.stringify({ email: email, pass: pass }));
    alert("Signup successful");
    window.location.href = "login.html";
}

function login() {
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPass").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.pass === pass) {
        alert("Login successful");
        window.location.href = "index.html";
    } else {
        alert("Invalid credentials");
    }
}

function submitForm() {
    alert("Leave Submitted Successfully");
}

function logout() {
    alert("Logged out successfully");
    window.location.href = "login.html";
}