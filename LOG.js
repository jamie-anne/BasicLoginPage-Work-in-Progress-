/*
let namee, password;

document.getElementById("button").onclick = function(){
    namee = document.getElementById("input_name").value;
    password = document.getElementById("input_password").value; 

    if(namee === "Jamie" && password === "jamjam13"){
        alert("Login successful!");
        localStorage.setItem("username", namee);
        window.location.href = "LOG2.html";
    } else {
        alert("Login failed! Please check your username and password.");
        document.getElementById("label").innerHTML = namee; 
        document.getElementById("input_name").value = "";
        document.getElementById("input_password").value = "";
    }
}
*/

document.getElementById("button").onclick = function () {
    const email = "jamie@gmail.com";
    const pass = "123jam";

    const email_input = document.getElementById("email");
    const pass_input = document.getElementById("password");

    const email_trim = email_input.value.trim();
    const password_trim = pass_input.value.trim();

    let focus = false; 
    clear();

    if (email_trim === "") {
        showError(email_input, "Email is required");
        if (!focus) { email_input.focus(); focus = true; }
    } else if (email_trim !== email) {
        showError(email_input, "Email not found");
        if (!focus) { email_input.focus(); focus = true; }
    }

    if (password_trim === "") {
        showError(pass_input, "Password is required");
        if (!focus) { pass_input.focus(); focus = true; }
    } else if (password_trim !== pass) {
        showError(pass_input, "Incorrect password");
        if (!focus) { pass_input.focus(); focus = true; }
    }

    if (email_trim === email && password_trim === pass) {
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
