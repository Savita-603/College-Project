const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;

            const adminEmail = "radha123@gmail.com";
            const adminPassword = "radha123";

            if (email === adminEmail && password === adminPassword) {

                alert("Login Successful! Welcome to SmokeWatch.");

                // Create login session
                sessionStorage.setItem("isLoggedIn", "true");

                // Redirect to main dashboard
                window.location.replace("index.html");

            } else {

                alert("Invalid Email or Password. Please try again.");

            }

        });

    }
