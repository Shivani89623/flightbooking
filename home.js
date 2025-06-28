
  let bookNow=()=> {
    // Check login status
    if (localStorage.getItem("isLoggedIn") === "true") {
      // Already logged in → allow booking
      window.location.href = "book.html";
    } else {
      // Not logged in → show alert & redirect
      alert("❌ Please login or signup first.");
      window.location.href = "sign.html"; // or "signup.html"
    }
  }

