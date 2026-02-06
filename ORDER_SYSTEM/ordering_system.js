
function myFunction() {
    const burger = document.getElementById("check1");
    const fries = document.getElementById("check2");
    const pizza = document.getElementById("check3");
    const shawarma = document.getElementById("check4");
    const tacos = document.getElementById("check5");
    const mango = document.getElementById("check6");
    const coke = document.getElementById("check7");
    const qty1 = parseInt(document.getElementById("q1").value);
    const qty2 = parseInt(document.getElementById("q2").value);
    const qty3 = parseInt(document.getElementById("q3").value);
    const qty4 = parseInt(document.getElementById("q4").value);
    const qty5 = parseInt(document.getElementById("q5").value);
    const qty6 = parseInt(document.getElementById("q6").value);
    const qty7 = parseInt(document.getElementById("q7").value);
    
    let subtotal = 0, vat = 0, totvat = 0, discount = 0, final = 0;
    document.getElementById("receipt").innerHTML="============== RECEIPT ==============";
    document.getElementById("line").innerHTML="===================================="
    document.getElementById("linee").innerHTML="===================================="
;   if(burger.checked == true){
        subtotal += 30 * qty1;
        document.getElementById("order1").innerText = "Burger - " + (30 * qty1);
    }else{
        document.getElementById("order1").innerText = "";
        document.getElementById("q1").value = 0;
    }   
    if(fries.checked == true){
        subtotal += 20 * qty2;
        document.getElementById("order2").innerText = "Fries - " + (20 * qty2);
    }else{
        document.getElementById("order2").innerText = "";
        document.getElementById("q2").value = 0;
    }
    if(pizza.checked == true){
        subtotal += 60 * qty3;
        document.getElementById("order3").innerText = "Pizza - " + (60 * qty3);
    }else{
        document.getElementById("order3").innerText = "";
        document.getElementById("q3").value = 0;
    }
    if(shawarma.checked == true){
        subtotal += 50 * qty4;
        document.getElementById("order4").innerText = "Shawarma - " + (50 * qty4);
    }else{
        document.getElementById("order4").innerText = "";
        document.getElementById("q4").value = 0;
    }
    if(tacos.checked == true){
        subtotal += 50 * qty5;
        document.getElementById("order5").innerText = "Tacos - " + (50 * qty5);
    }else{
        document.getElementById("order5").innerText = "";
        document.getElementById("q5").value = 0;
    }
    if(mango.checked == true){
        subtotal += 50 * qty6;
        document.getElementById("order6").innerText = "Mango Shake - " + (50 * qty6);
    }else{
        document.getElementById("order6").innerText = "";
        document.getElementById("q6").value = 0;
    }
    if(coke.checked == true){
        subtotal += 50 * qty7;
        document.getElementById("order7").innerText = "Coke - " + (50 * qty7);
    }else{
        document.getElementById("order7").innerText = "";
        document.getElementById("q7").value = 0;
    }

    document.getElementById("total").innerText = "SUBTOTAL: " + subtotal.toFixed(2);
    vat = subtotal * 0.12;
    totvat = subtotal + vat;
    discount = totvat * 0.10;
    final =totvat - discount;
    document.getElementById("vat").innerText = "VAT (12%): " + vat.toFixed(2);
    document.getElementById("total_vat").innerText = "TOTAL with VAT: " + totvat.toFixed(2);
    document.getElementById("discount").innerText = "DISCOUNT: "+ discount.toFixed(2);
    document.getElementById("final_amount").innerText = "FINAL AMOUNT: "+ final.toFixed(2);
}

const button1 = document.getElementById("Order_Button");
const button2 = document.getElementById("Update_Button");

button1.addEventListener("click", myFunction);
button2.addEventListener("click", myFunction);


document.getElementById("Clear_Button").onclick= function() {
    document.getElementById("receipt").innerHTML="";
    document.getElementById("order1").innerText = "";
    document.getElementById("order2").innerText = "";
    document.getElementById("order3").innerText = "";
    document.getElementById("order4").innerText = "";
    document.getElementById("order5").innerText = "";
    document.getElementById("order6").innerText = "";
    document.getElementById("order7").innerText = "";
    document.getElementById("total").innerText = "";
    document.getElementById("line").innerText = "";
    document.getElementById("linee").innerText = "";
    document.getElementById("vat").innerText = "";
    document.getElementById("total_vat").innerText = "";
    document.getElementById("discount").innerText = "";
    document.getElementById("final_amount").innerText = "";
    document.getElementById("q1").value = 0;
    document.getElementById("q2").value = 0;
    document.getElementById("q3").value = 0;
    document.getElementById("q4").value = 0;
    document.getElementById("q5").value = 0;
    document.getElementById("q6").value = 0;
    document.getElementById("q7").value = 0;
    const burger = document.getElementById("check1");
    const fries = document.getElementById("check2");
    const pizza = document.getElementById("check3");
    const shawarma = document.getElementById("check4");
    const tacos = document.getElementById("check5");
    const mango = document.getElementById("check6");
    const coke = document.getElementById("check7");
    burger.checked = false;
    fries.checked = false;
    pizza.checked = false;
    shawarma.checked = false;
    tacos.checked = false;
    mango.checked = false;
    coke.checked = false;
}
