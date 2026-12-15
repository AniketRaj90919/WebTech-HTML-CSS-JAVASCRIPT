document.addEventListener("DOMContentLoaded", function () {

    const inputs =
        document.querySelectorAll("input");

    const currentPassword = inputs[0];
    const newPassword = inputs[1];
    const confirmPassword = inputs[2];


    const clearBtn =
        document.querySelector(".clear");

    const updateBtn =
        document.querySelector(".update");


    clearBtn.addEventListener("click", function () {

        currentPassword.value = "";
        newPassword.value = "";
        confirmPassword.value = "";

        const successMessage =
            document.getElementById("successMessage");

        successMessage.textContent = "";
        successMessage.style.display = "none";

    });


    updateBtn.addEventListener("click", function () {

        if (
            currentPassword.value === "" ||
            newPassword.value === "" ||
            confirmPassword.value === ""
        ) {

            alert("Please fill all fields.");
            return;
        }


        let users =
            JSON.parse(localStorage.getItem("users")) || {};


        if (!users[currentUser.email]) {

            alert("User not found.");
            return;
        }


        if (
            currentPassword.value !==
            users[currentUser.email].password
        ) {

            alert("Current password is incorrect.");
            return;
        }


        if (newPassword.value.length < 8) {

            alert(
                "Password must be at least 8 characters."
            );

            return;
        }


        if (
            newPassword.value !==
            confirmPassword.value
        ) {

            alert("Passwords do not match.");
            return;
        }


        users[currentUser.email].password =
            newPassword.value;


        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        const successMessage =
            document.getElementById("successMessage");

        successMessage.textContent =
            "Password Updated Successfully!";

        successMessage.style.display = "flex";


        currentPassword.value = "";
        newPassword.value = "";
        confirmPassword.value = "";

    });

});