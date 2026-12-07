const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function () {

            sessionStorage.removeItem("isLoggedIn");

            alert("You have been logged out successfully.");

            window.location.replace("login.html");

        });

    }
