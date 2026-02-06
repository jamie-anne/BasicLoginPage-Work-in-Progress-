let register_name = []; 
let logged_in_users = [];

function register(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("registerMessage");

    if (name === "") {
        message.style.color = "red";
        message.innerText = "Name must not be empty.";
        return false;
    }

    if (isNaN(age) || age < 15 || age > 100) {
        message.style.color = "red";
        message.innerText = "Age must be a number between 15 and 100.";
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        message.style.color = "red";
        message.innerText = "Email must follow a correct format.";
        return false;
    }

    let student = {
        name: name,
        age: age,
        email: email
    };

    register_name.push(student);
    message.style.color = "green";
    message.innerText = "Registration successful!";
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("email").value = "";
    console.log("Registered Students:", register_name);
    return false;
}


function login(event) {
    event.preventDefault();
    const loginName = document.getElementById("loginName").value.trim();
    const message = document.getElementById("loginMessage");

    if (loginName === "") {
        message.style.color = "red";
        message.innerText = "Please enter your name.";
        return false;
    }

    const found = register_name.find(student => student.name.toLowerCase() === loginName.toLowerCase());
    if (found) {
        const already = logged_in_users.find(user => user.toLowerCase() === loginName.toLowerCase());
        if (!already) {
            logged_in_users.push(loginName);
        }
        message.style.color = "green";
        message.innerText = `Welcome, ${found.name}! You are now logged in.`;
    } else {
        message.style.color = "red";
        message.innerText = "Name not found. Please register first.";
    }

    document.getElementById("loginName").value = "";
    console.log("Logged In Users:", logged_in_users);
    return false;
}


function search(event) {
    event.preventDefault();

    const searchName = document.getElementById("searchName").value.trim();
    const message = document.getElementById("searchMessage");
    const info = document.getElementById("studentInfo");
    if (searchName === "") {
        message.style.color = "red";
        message.innerText = "Please enter a name to search.";
        info.innerText = "";
        return false;
    }

    const found = register_name.find(student => student.name.toLowerCase() === searchName.toLowerCase());

    if (found) {
        message.innerText = "";
        info.innerHTML = `
            <strong>Student Found:</strong><br>
            Name: ${found.name}<br>
            Age: ${found.age}<br>
            Email: ${found.email}
        `;
    } else {
        message.style.color = "red";
        message.innerText = "No student found with that name.";
        info.innerText = "";
    }
    document.getElementById("searchName").value = "";

    return false;
}

function search(event) {
    event.preventDefault();

    const searchName = document.getElementById("searchName").value.trim();
    const message = document.getElementById("searchMessage");
    const info = document.getElementById("studentInfo");

    if (searchName === "") {
        message.style.color = "red";
        message.innerText = "Please enter a name to search.";
        info.innerText = "";
        return false;
    }


    const found = register_name.find(student => student.name.toLowerCase() === searchName.toLowerCase());
    if (found) {
        message.style.color = "green";
        message.innerText = `Name found! Displaying all registered students:`;
        let allStudentsHTML = "";
        register_name.forEach((student, index) => {
            allStudentsHTML += `
                <strong>Student ${index + 1}:</strong><br>
                Name: ${student.name}<br>
                Age: ${student.age}<br>
                Email: ${student.email}<br><br>
            `;
        });
        info.innerHTML = allStudentsHTML;

    } else {
        message.style.color = "red";
        message.innerText = "No student found with that name.";
        info.innerText = "";
    }

    document.getElementById("searchName").value = "";

    return false;
}
