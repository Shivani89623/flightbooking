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
let storedData = JSON.parse(localStorage.getItem("signupData"));

    if (!storedData) {
        alert("No user found. Please sign up first.");
        location.href="sign.html";
        return false;
    }
    

    if (storedData.email === loginemail && storedData.password === loginpassword) {
          localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("username", storedData.name);  //  Store name for greeting
        alert("Login Successful! Redirecting to home...");
        window.location.href = "book.html";
    } else {
        alert("Invalid email or password");
    }

    return false;
}




 



  