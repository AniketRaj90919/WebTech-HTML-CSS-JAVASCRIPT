let currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);

if (!currentUser) {
    alert("Please login first.");
    window.location.href = "signin.html";
}

document.addEventListener("DOMContentLoaded", function () {

    const userName =
        document.querySelector(".user-info h3");

    if (userName) {
        userName.textContent =
            currentUser.firstName + " " +
            currentUser.lastName;
    }


    const userEmail =
        document.querySelector(".user-info p");

    if (userEmail) {
        userEmail.textContent =
            currentUser.email;
    }


    const userInitials =
        document.getElementById("userInitials");

    if (userInitials) {

        const initials =
            currentUser.firstName.charAt(0) +
            currentUser.lastName.charAt(0);

        userInitials.textContent =
            initials.toUpperCase();
    }


    const welcome =
        document.querySelector(".welcome-card h2");

    if (welcome) {

        welcome.textContent =
            "Welcome back, " +
            currentUser.firstName + " " +
            currentUser.lastName;
    }


    const menuItems =
        document.querySelectorAll(".menu li");

    menuItems.forEach(function (item) {

        item.addEventListener("click", function () {

            const text =
                item.textContent.trim();

            if (text.includes("Overview")) {
                window.location.href = "overview.html";
            }

            else if (text.includes("Profile Settings")) {
                window.location.href = "profile.html";
            }

            else if (text.includes("Security")) {
                window.location.href = "security.html";
            }

            else if (text.includes("Notification")) {
                window.location.href = "notification.html";
            }

            else if (text.includes("Help & Support")) {
                window.location.href = "help.html";
            }

            else if (text.includes("Sign Out")) {

                localStorage.removeItem("currentUser");

                alert("Logged Out Successfully!");

                window.location.href = "signin.html";
            }
        });
    });

});