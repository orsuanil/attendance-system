function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === "Anil" && password === "orsuanil@3032"){

        window.location.href = "index.html";

    }

    else{

        document.getElementById("error").innerText =
        "Invalid Username or Password";

    }

}