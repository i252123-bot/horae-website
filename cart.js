const rows=document.querySelectorAll("table tr");
rows.forEach(row => {
    const sub_b = row.querySelector(".sub");
    const add_b = row.querySelector(".add");
    const quantity = row.querySelector(".quantity");
    const price = row.querySelector(".price");
    const total = row.querySelector(".total");
    if(!sub_b || !add_b) 
      return;
    let Q=1;
    let item_p=Number(price.textContent.replace("PKR Rs.","").replace(",",""));
    function updateTotal(){
        total.textContent=item_p*Q;
    }
    add_b.addEventListener("click", () =>{
        Q++;
        quantity.textContent=Q;
        updateTotal();
    });
    sub_b.addEventListener("click", () =>{
        if (Q>1){
            Q--;
            quantity.textContent=Q;
            updateTotal();
        }
    });
});
document.getElementById("checkout").addEventListener("click", () => {
    window.location.href = "payment.html";
});
