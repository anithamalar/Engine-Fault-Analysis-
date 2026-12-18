
// // GET HTML ELEMENTS

// const loginForm = document.getElementById("loginForm");

// const username = document.getElementById("username");

// const password = document.getElementById("password");

// const togglePassword = document.getElementById("togglePassword");

// const message = document.getElementById("message");

// const forgotPassword = document.getElementById("forgotPassword");


// // SHOW / HIDE PASSWORD

// togglePassword.addEventListener("click", function () {

//     if (password.type === "password") {

//         password.type = "text";

//         togglePassword.textContent = "Hide";

//         togglePassword.setAttribute("aria-label", "Hide password");

//     } else {

//         password.type = "password";

//         togglePassword.textContent = "Show";

//         togglePassword.setAttribute("aria-label", "Show password");
//     }

// });


// // LOGIN FORM VALIDATION

// loginForm.addEventListener("submit", function (event) {

//     event.preventDefault();

//     const userValue = username.value.trim();

//     const passwordValue = password.value.trim();

//     message.textContent = "";

//     message.style.color = "#d9534f";


//     // CHECK EMPTY FIELDS

//     if (userValue === "" || passwordValue === "") {

//         message.textContent = "Please enter all required fields.";

//         return;
//     }


//     // CHECK PASSWORD LENGTH

//     if (passwordValue.length < 8) {

//         message.textContent = "Password must contain at least 8 characters.";

//         return;
//     }


//     // FRONTEND VALIDATION SUCCESS

//     message.style.color = "#087443";

//     message.textContent =
//         "Form validated successfully. Backend authentication is required.";

// });


// // FORGOT PASSWORD

// forgotPassword.addEventListener("click", function (event) {

//     event.preventDefault();

//     alert("Please contact your system administrator to reset your password.");

// });



const loginForm = document.getElementById("loginForm");

const username = document.getElementById("username");

const password = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const message = document.getElementById("message");

const forgotPassword = document.getElementById("forgotPassword");


// SHOW / HIDE PASSWORD

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.textContent = "Hide";

    } else {

        password.type = "password";
        togglePassword.textContent = "Show";

    }

});


// LOGIN VALIDATION AND DASHBOARD REDIRECT

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const userValue = username.value.trim();

    const passwordValue = password.value.trim();

    message.style.color = "#d9534f";

    if (userValue === "" || passwordValue === "") {

        message.textContent = "Please enter all required fields.";
        return;

    }

    if (passwordValue.length < 8) {

        message.textContent = "Password must contain at least 8 characters.";
        return;

    }

    message.style.color = "#087443";

    message.textContent = "Login successful! Redirecting...";

    setTimeout(function () {

        window.location.href = "dashboard.html";

    }, 1000);

});


// FORGOT PASSWORD

forgotPassword.addEventListener("click", function (event) {

    event.preventDefault();

    alert("Please contact your system administrator.");

});
