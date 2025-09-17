
let sett=()=>{
let Name = document.querySelector("#signname").value
let Email= document.querySelector("#signemail").value
let usernumber = document.querySelector("#signnumber").value
let Pass = document.querySelector("#signpass").value
let Cpass = document.querySelector("#signcpass").value

    let namebox = document.querySelector("#signname");
    let numbox = document.querySelector("#signnumber");
    let emailbox = document.querySelector("#signemail");
    let passbox = document.querySelector("#signpass");
    let cpassbox = document.querySelector("#signcpass");

    if (Name == "") {
        namebox.placeholder = "Please enter your name!";
        namebox.style.border = "1px solid red";
        namebox.style.color = "red";
        return false;
    }

    if (usernumber == "") {
        numbox.placeholder = "Please enter number!";
        numbox.style.border = "1px solid red";
        return false;
    } else if (isNaN(usernumber)) {
        numbox.placeholder = "Enter only number!";
        numbox.style.border = "1px solid red";
        numbox.style.color = "red";
        return false;
    } else if (usernumber.length != 10) {
        numbox.placeholder = "Please enter 10-digit number!";
        numbox.style.border = "1px solid red";
        numbox.style.color = "red";
        return false;
    }

    if (Email == "") {
        emailbox.placeholder = "Please enter your email!";
        emailbox.style.border = "1px solid red";
        emailbox.style.color = "red";
        return false;
    } else if (!(Email.includes("@") && Email.includes(".com"))) {
        emailbox.placeholder = "Please enter valid email!";
        emailbox.style.border = "1px solid red";
        emailbox.style.color = "red";
        return false;
    }

    if (Pass == "") {
        passbox.placeholder = "Enter your password!";
        passbox.style.border = "1px solid red";
        passbox.style.color = "red";
        return false;
    } else if (Pass.length > 8) {
        passbox.placeholder = "Password must be max 8 characters!";
        passbox.style.border = "1px solid red";
        passbox.style.color = "red";
        return false;
    } else if (!(/[0-9]/.test(Pass) && /[!@#$%^&*]/.test(Pass) && /[A-Z]/.test(Pass) && /[a-z]/.test(Pass))) {
        passbox.placeholder = "Enter strong password!";
        passbox.style.border = "1px solid red";
        passbox.style.color = "red";
        return false;
    }

    if (Cpass == "") {
        cpassbox.placeholder = "Confirm your password!";
        cpassbox.style.border = "1px solid red";
        cpassbox.style.color = "red";
        return false;
    } else if (Cpass !== Pass) {
        cpassbox.placeholder = "Passwords do not match!";
        cpassbox.style.border = "1px solid red";
        cpassbox.style.color = "red";
        return false;
       
    }
 //return true;


    let Data = {
        name: Name,
        email: Email,
        number: usernumber,
        password:Pass
    };

    localStorage.setItem("signupData", JSON.stringify(Data));
    alert("Signup Successful! Redirecting to login...");
    location.href = "login.html";
    return false;

}


