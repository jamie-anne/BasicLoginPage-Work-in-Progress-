const product = [
  {name: "Laptop", price: 1200},
  {name: "Smartphone", price: 800},
  {name: "Tablet", price: 400},
  {name: "Monitor", price: 300},
  {name: "Keyboard", price: 100}
];

let cart = []; 
let total = 0;
let output = "";
for (let i = 0; i < product.length; i++) {
  output += `
    <p>
      ${product[i].name} - $${product[i].price}
      <button onclick="addToCart(${i})">Add to Cart</button> 
    </p>
  `;
}
document.getElementById("productList").innerHTML = output;



function addToCart(index) {
  cart.push(product[index]); 
   total += product[index].price;
  displayCart();
}

function removeFromCart(index) {
    total -= cart[index].price;  
    cart.splice(index, 1);      
    displayCart();            
}

function displayCart() {
    let cartOutput = "";
    for (let i = 0; i < cart.length; i++) {
    cartOutput += `
        <p>
        ${cart[i].name} - $${cart[i].price}
        <button onclick="removeFromCart(${i})">Delete</button>
        </p>
    `;
    }
    document.getElementById("cartList").innerHTML = cartOutput;
    document.getElementById("total").innerText = total;
    document.getElementById("display").innerText = total;   
}


function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const credit = document.getElementById("credit").value.trim();
    const message = document.getElementById("message");
    if (cart.length === 0) {
        message.style.color = "red";
        message.innerText = "Your cart is empty. Please add items to your cart before checking out.";
        return false;
    }
    if (name.length < 3){
        message.style.color = "red";
        message.innerText = "Name must be at least 3 characters long.";
        return false;
    }
    if( !email.includes("@") || !email.includes(".")) {
        message.style.color = "red";
        message.innerText = "Please enter a valid email address.";
        return false;
    }
    if (address.length < 10) {
        message.style.color = "red";
        message.innerText = "Address must be at least 10 characters long.";
        return false;
    }
    if (credit.length !== 16 || isNaN(credit)) {
        message.style.color = "red";
        message.innerText = "Credit card number must be exactly 16 digits.";
        return false;
    }

    message.style.color = "green";
    message.innerText = "Form submitted successfully!";
   

document.querySelector("form").reset();
cart = [];
total = 0;
displayCart();
return false;

}
