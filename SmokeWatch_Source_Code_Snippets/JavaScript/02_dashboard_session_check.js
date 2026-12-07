const sensorTable = document.getElementById("sensorTable");

    // If user is not logged in, redirect to login page
    if (sensorTable) {

        const isLoggedIn = sessionStorage.getItem("isLoggedIn");

        if (isLoggedIn !== "true") {

            window.location.replace("login.html");
            return;

        }

    }
