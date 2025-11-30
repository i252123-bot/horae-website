const form=document.querySelector("form");
const inputs=form.querySelectorAll("input");
const nameInput=inputs[0];
const cardInput=inputs[1];
const expiryInput=inputs[2];
const cvvInput=inputs[3];
const contactInput=inputs[4];
form.addEventListener("submit",function(e){
    e.preventDefault(); 
    let name=nameInput.value.trim();
    let card=cardInput.value.trim();
    let expiry=expiryInput.value;
    let cvv=cvvInput.value.trim();
    let contact=contactInput.value.trim();
    if (!name || !card || !expiry || !cvv || !contact){
        alert("Please fill out all fields.");
        return;
    }
    if (card.length<12 || card.length>19){
        alert("Card number must be between 12 and 19 digits.");
        return;
    }
    if (cvv.length !== 3){
        alert("CVV must be exactly 3 digits.");
        return;
    }

    if (contact.length<10){
        alert("Enter a valid contact number.");
        return;
    }
    window.location.href = "thanku.html";
    window.location.href = "homepage.html";
});
