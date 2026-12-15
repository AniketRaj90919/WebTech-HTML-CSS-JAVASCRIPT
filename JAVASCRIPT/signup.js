const signupForm = document.getElementById("signupForm");

const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const emailInput = document.getElementById("signupEmail");
const passwordInput = document.getElementById("signupPassword");
const confirmPasswordInput = document.getElementById("confirmPassword");
const termsInput = document.getElementById("terms");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");


signupForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (firstName === "") {
        alert("First Name is required.");
        return;
    }

    if (lastName === "") {
        alert("Last Name is required.");
        return;
    }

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

emailError.textContent = "";
emailInput.classList.remove("input-error");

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
            "Use at least 8 characters with one letter and one number.";

        passwordInput.classList.add("input-error");

        return;
    }


    passwordError.textContent = "";
    passwordInput.classList.remove("input-error");

    if (confirmPassword === "") {

        alert("Please confirm your password.");

        return;
    }


    if (password !== confirmPassword) {

        alert("Passwords do not match.");

        return;
    }
    if (!termsInput.checked) {
       alert("Please agree to the terms.");
       return;
    }
    
    let users =
        JSON.parse(localStorage.getItem("users")) || {};


    if (users[email]) {

        alert("Email already exists.");

        window.location.href = "signin.html";

        return;
    }


    users[email] = {
        firstName: firstName,
        lastName: lastName,
        password: password
    };


    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );


    alert("Account Created Successfully!");

    window.location.href = "signin.html";

});