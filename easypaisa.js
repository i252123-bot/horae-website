document.getElementById("easyform").addEventListener("submit", function(e){
    e.preventDefault(); 
    let mobile = document.getElementById("mobile").value.trim();
    let pin = document.getElementById("pin").value.trim();
    let email = document.getElementById("email").value.trim();
    if(mobile===""||pin===""||email===""){
        alert("Please fill all fields!");
        return;
    }
    if(pin.length<4){
        alert("PIN must be at least 4 digits!");
        return;
    }
    alert("Easypaisa payment submitted successfully!");   
    window.location.href = "homepage.html";
});
