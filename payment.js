document.addEventListener("DOMContentLoaded", function() {
    const pay_opt=document.getElementsByName("pay");

    pay_opt.forEach(option =>{
        option.addEventListener("change",function() {
            if (this.id==="1"){
                window.location.href = "thanku.html";
                window.location.href = "homepage.html";
            }
            else if (this.id==="2"){
                window.location.href = "visa.html";
            }
            else if (this.id==="3"){
                window.location.href = "easypaisa.html";
            }
        });
    });
});
