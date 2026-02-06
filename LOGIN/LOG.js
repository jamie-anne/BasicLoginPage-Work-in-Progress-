document.getElementById("button").onclick = function () {
    const email = "jamie@gmail.com";
    const pass = "123jam";

    const email_input = document.getElementById("email");
    const pass_input = document.getElementById("password");

    const email_trim = email_input.value.trim();
    const password_trim = pass_input.value.trim();

    let focus = false;
    let isValid = true; 
    clear();


    if (email_trim === "") {
        showError(email_input, "Email is required");
        if (!focus) { email_input.focus(); focus = true; }
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email_trim)) {
        showError(email_input, "Invalid email format");
        if (!focus) { email_input.focus(); focus = true; }
        isValid = false;
    } else if (email_trim !== email) {
        showError(email_input, "Email not found");
        if (!focus) { email_input.focus(); focus = true; }
        isValid = false;
    }
    
    if (password_trim === "") {
        showError(pass_input, "Password is required");
        if (!focus) { pass_input.focus(); focus = true; }
        isValid = false;
    } else if (password_trim !== pass) {
        showError(pass_input, "Password didn't match");
        if (!focus) { pass_input.focus(); focus = true; }
        isValid = false;
    }

    if (isValid) {
        alert("Login successful!");
        window.location.href = "LOG2.html";
    }
};

function showError(input, message) {
    input.classList.add("error");
    let msg = document.createElement("div");
    msg.className = "error-message";
    msg.innerText = message;
    input.parentNode.appendChild(msg);
}

function clear() {
    document.querySelectorAll(".error").forEach(el => el.classList.remove("error"));
    document.querySelectorAll(".error-message").forEach(el => el.remove());
}

document.getElementById("email").addEventListener("input", clear);
document.getElementById("password").addEventListener("input", clear);