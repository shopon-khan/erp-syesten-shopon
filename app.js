document.getElementById("login").addEventListener("click", function(e) {
   e.preventDefault();
   const login = document.getElementById("login-form").classList.remove("hidden");
   

    console.log("Login button clicked");
});

// home function to remove login
document.getElementById("signup-btn").addEventListener("click", function(e) {
   e.preventDefault();
   const signup = document.getElementById("signup-form").classList.remove("hidden");
//    const divContainer = document.getElementById("div-conatiner").classList.add("hidden");

    console.log("Login button clicked");
});

// redairect to another page

// 1. dom seclection 2. input value collect and match 3. function add to redirect page

document.getElementById("btnSignUp").addEventListener("click", function(e) {
    e.preventDefault();
    const phoneNumber = document.getElementById("phone-number").value;
    const password = document.getElementById("password").value;
    

    if (phoneNumber == "019" && password == "123456") {
        alert(" Are you want to signup ? Sign Up successful!");
        // Redirect to another page
        window.location.href = "login.html";
    } else {
        alert("Please fill in all fields.");
    }
});

// login function start 

document.getElementById("loginBtn").addEventListener("click", function(e) {
    e.preventDefault();
    const phoneNumber = document.getElementById("phone-field").value;
    const password = document.getElementById("password-field").value;

    if (phoneNumber == "019" && password == "123456") {
        alert("Login successful!");
        // Redirect to another page
        window.location.href = "dashboard.html";
    } else {
        alert("wrong phone number or password.");
    }
});

// login function end

