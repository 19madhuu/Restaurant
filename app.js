let sign = document.querySelector(".sign-up");
let popup = document.querySelector(".signup");

sign.addEventListener("click", () => {
    popup.classList.remove("hide");
});

function closePopup (){
    console.log("function is called");
    popup.classList.add("hide");
}

// Login page validation
function myfunction(){
let val_name = document.getElementById("log-ename").value.trim();
let val_pass = document.getElementById("log-pwd").value.trim();

if (val_name === "" || val_pass === "") {
    console.log("flag");
    alert("Please enter both email and password");
    return false; // Prevent form submission
}


if(val_name === "admin" && val_pass === "123"){
    // console.log("flag");
<<<<<<< HEAD
    // alert("Succesfully login");
    window.location.href="../first.html";
   
    return false; 
=======
    alert("Succesfully login");
    // console.log("hey");
    return true;
>>>>>>> fbc6262b619b8c3a296cde5669031872306997aa
}
else{
    console.log("flag");
    alert("Check the email and password");
    return false;
}
}