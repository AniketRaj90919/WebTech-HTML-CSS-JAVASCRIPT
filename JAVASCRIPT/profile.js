document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("fullName").value =
        currentUser.firstName + " " +
        currentUser.lastName;

    document.getElementById("email").value =
        currentUser.email;


    let profile =
        JSON.parse(localStorage.getItem("profile")) || {};


    document.getElementById("dob").value =
        profile.dob || "";

    document.getElementById("phone").value =
        profile.phone || "";

    document.getElementById("address").value =
        profile.address || "";

    document.getElementById("pincode").value =
        profile.pincode || "";

    document.getElementById("city").value =
        profile.city || "";

    document.getElementById("country").value =
        profile.country || "";

    document.getElementById("github").value =
        profile.github || "";


    document.getElementById("saveBtn")
        .addEventListener("click", function () {

            const profileData = {

                dob: document.getElementById("dob").value,

                phone: document.getElementById("phone").value,

                address: document.getElementById("address").value,

                pincode: document.getElementById("pincode").value,

                city: document.getElementById("city").value,

                country: document.getElementById("country").value,

                github: document.getElementById("github").value
            };


            localStorage.setItem(
                "profile",
                JSON.stringify(profileData)
            );


            document.getElementById(
                "cancelMessage"
            ).style.display = "none";


            const saveMessage =
                document.getElementById("saveMessage");

            saveMessage.textContent =
                "Save changes Successfully!";

            saveMessage.style.display = "flex";

        });


    document.getElementById("cancelBtn")
        .addEventListener("click", function () {

            const savedProfile =
                JSON.parse(
                    localStorage.getItem("profile")
                ) || {};


            document.getElementById("dob").value =
                savedProfile.dob || "";

            document.getElementById("phone").value =
                savedProfile.phone || "";

            document.getElementById("address").value =
                savedProfile.address || "";

            document.getElementById("pincode").value =
                savedProfile.pincode || "";

            document.getElementById("city").value =
                savedProfile.city || "";

            document.getElementById("country").value =
                savedProfile.country || "";

            document.getElementById("github").value =
                savedProfile.github || "";


            document.getElementById(
                "saveMessage"
            ).style.display = "none";


            const cancelMessage =
                document.getElementById("cancelMessage");

            cancelMessage.textContent =
                "Cancel changes Successfully!";

            cancelMessage.style.display = "flex";

        });

});