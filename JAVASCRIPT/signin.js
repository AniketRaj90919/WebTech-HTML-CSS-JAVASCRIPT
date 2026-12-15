const loginBtn = document.getElementById("loginBtn");

const emailInput = document.getElementById("loginEmail");
const passwordInput = document.getElementById("loginPassword");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");


loginBtn.addEventListener("click", function () {

    const email = emailInput.value.trim();
    const password = passwordInput.value;


    emailError.textContent = "";
    passwordError.textContent = "";

    emailInput.classList.remove("input-error");
    passwordInput.classList.remove("input-error");

    if (email === "") {

        emailError.textContent = "Email is required.";

        emailInput.classList.add("input-error");

        return;
    }

    const username = email.split("@")[0];

    if (username.length <= 3) {

        emailError.textContent =
            "Email must have more than 3 characters before @.";

        emailInput.classList.add("input-error");

        return;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        emailError.textContent =
            "Enter a valid email address.";

        emailInput.classList.add("input-error");

        return;
    }

    if (password === "") {

        passwordError.textContent =
            "Password is required.";

        passwordInput.classList.add("input-error");

        return;
    }


    if (password.length < 8) {

        passwordError.textContent =
            "Password must be at least 8 characters.";

        passwordInput.classList.add("input-error");

        return;
    }

    const passwordPattern =
        /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

    if (!passwordPattern.test(password)) {

        passwordError.textContent =
            "Password must contain at least one letter and one number.";

        passwordInput.classList.add("input-error");

        return;
    }

    let users =
        JSON.parse(localStorage.getItem("users")) || {};


    if (!users[email]) {

        alert("User not found. Please sign up first.");

        return;
    }

    if (users[email].password !== password) {

        alert("Incorrect password.");

        return;
    }

    const currentUser = {

        email: email,

        firstName: users[email].firstName,

        lastName: users[email].lastName

    };


    localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser)
    );


    alert("Login Successful!");

    window.location.href = "overview.html";

});