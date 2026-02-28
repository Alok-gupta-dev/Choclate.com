function decrease_qty(){    
    let qty=document.getElementById("quantity");
    let value=parseInt(qty.value);
    if(value>1){
        qty.value=value-1;
    }    
}
function increase_qty(){    
    let qty=document.getElementById("quantity");
    qty.value=parseInt(qty.value)+1; 
        if(qty.value>10){
        alert("sorry! product has been enough.");
        qty.value=parseInt(qty.value)-1; 
    }   
}
let piece=document.getElementById("quantity").value;
  document.getElementById("piece").innerHTML=piece+"quantity";

// ======================
//  at the time of purchase you have to choose pytm method 
// ============================

function order_placed(){
    let radio = document.getElementById("payment-method-radio-btn").checked;

if(radio){
    alert("Your Order has been Placed");
}
else{
    alert("please select your payment method");
}
  }







//   ============================
//        add to cart
// ==========================

  function add_to_cart(){    
    let qty = document.getElementById("cartNumber");

    let currentValue = parseInt(qty.value) || 0;

    if(currentValue >= 10){
        alert("sorry! product has been enough.");
        return;
    }

    qty.value = currentValue + 1;


    alert("choclate added in cart😊");
}


 function remove_from_cart(){    
    let qty = document.getElementById("cartNumber");

    let currentValue = parseInt(qty.value) || 0;

    if(currentValue <= -10){
        alert("nothing in cart");
        return;
    }

    qty.value = currentValue - 1;
}


document.addEventListener("DOMContentLoaded", function () {
    updateAll();
});

function decrease_qty(){    
    let qty = document.getElementById("quantity");
    let value = parseInt(qty.value) || 1;

    if(value > 1){
        qty.value = value - 1;
        updateAll();
    }
}

function increase_qty(){    
    let qty = document.getElementById("quantity");
    let value = parseInt(qty.value) || 1;

    if(value >= 10){
        alert("sorry! product has been enough.");
        return;
    }

    qty.value = value + 1;
    updateAll();
}

// ===============================
//  at the time of pay now calculation in product page
// ======================================

function updateAll(){
    let qty = parseInt(document.getElementById("quantity").value) || 1;

    // Update quantity text
    document.getElementById("piece").innerHTML = qty + " quantity";

    // ===== Price Calculation =====
    let productPricePerItem = 190;
    let deliveryCost = 39;
    let discountPercent = 5;
    let taxPercent = 10; // 5% CGST + 5% SGST

    let productTotal = productPricePerItem * qty;

    let cgst = productTotal * 0.05;
    let sgst = productTotal * 0.05;
    let gst = cgst + sgst;

    let discount = (productTotal * discountPercent) / 100;

    let finalTotal = productTotal + gst + deliveryCost - discount;

    // Update UI (order-slipt values in same order as HTML)
    let priceFields = document.querySelectorAll(".order-slipt span:last-child");

    priceFields[0].innerHTML = "+" + productTotal.toFixed(2);
    priceFields[1].innerHTML = cgst.toFixed(2);
    priceFields[2].innerHTML = sgst.toFixed(2);
    priceFields[3].innerHTML = "+" + gst.toFixed(2);
    priceFields[4].innerHTML = "+" + deliveryCost.toFixed(2);
    priceFields[5].innerHTML = "-" + discount.toFixed(2);
    priceFields[6].innerHTML = "<strong>" + finalTotal.toFixed(2) + "</strong>";

}

// =================================
//     login and sign page validation
// =====================================
function validation(){

    var a = document.getElementById("login_contact").value;
    var b = document.getElementById("login-user").value;
    var e = document.getElementById("user-email").value;

    if(a=="" || b=="" || e==""){
        alert("fill all data?");
        return false;
    }
    else if(a.length!=10){
        alert("contact should be valid");
        return false;
    }
    else if(isNaN(a)){
        alert("see contact?");
        return false;
    }
    else{
        
        localStorage.setItem("userName", b);
        localStorage.setItem("userEmail", e);

        return true;
    }
}



// ==================================
// respnsive toggle dropdown
// =============================


document.addEventListener("DOMContentLoaded", function() {
    const hamburger = document.querySelector(".hamburger");
    const mobileMenu = document.querySelector(".mobile-menu");

    // Toggle mobile menu
    hamburger.addEventListener("click", () => {
        mobileMenu.style.display = mobileMenu.style.display === "flex" ? "none" : "flex";
    });

    // Toggle main dropdown
    document.querySelectorAll(".mobile-dropdown-toggle").forEach(function(toggle) {
        toggle.addEventListener("click", function(e) {
            e.preventDefault();
            const menu = this.nextElementSibling;
            menu.style.display = menu.style.display === "block" ? "none" : "block";
        });
    });

    // Toggle nested dropdown
    document.querySelectorAll(".nested-toggle").forEach(function(toggle) {
        toggle.addEventListener("click", function(e) {
            e.preventDefault();
            const nestedMenu = this.nextElementSibling;
            nestedMenu.style.display = nestedMenu.style.display === "block" ? "none" : "block";
        });
    });
});
