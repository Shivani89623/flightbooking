 let login=()=>{

    let loginemail=document.querySelector("#loginemail").value
    let loginpassword=document.querySelector("#loginpassword").value

 let emailbox = document.querySelector("#loginemail");
    let passbox = document.querySelector("#loginpassword");



    if (loginemail == "") {
        emailbox.placeholder = "Please enter your email!";
        emailbox.style.border = "1px solid red";
        emailbox.style.color = "red";
        return false;
    } else if (!(loginemail.includes("@") && loginemail.includes(".com"))) {
        emailbox.placeholder = "Please enter valid email!";
        emailbox.style.border = "1px solid red";
        emailbox.style.color = "red";
        return false;
    }
     if (loginpassword == "") {
        passbox.placeholder = "Enter your password!";
        passbox.style.border = "1px solid red";
        passbox.style.color = "red";
        return false;
    } else if (loginpassword.length > 8) {
        passbox.placeholder = "Password must be max 8 characters!";
        passbox.style.border = "1px solid red";
        passbox.style.color = "red";
        return false;
    } else if (!(/[0-9]/.test(loginpassword) && /[!@#$%^&*]/.test(loginpassword) && /[A-Z]/.test(loginpassword) && /[a-z]/.test(loginpassword))) {
        passbox.placeholder = "Enter strong password!";
        passbox.style.border = "1px solid red";
        passbox.style.color = "red";
        return false;
    }


    let Data = {
    
        email: loginemail,
        
        password: loginpassword
    };

    localStorage.getItem("loginData", JSON.stringify(Data));
    alert("login Successful! Redirecting to home...");

localStorage.setItem("isLoggedIn",true);
    location.href = "index.html";
    return false;

}
 