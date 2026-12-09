function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card">
        <h2 class="card-header">${item.name}</h2>
        <img src="${item.img}" alt="" />
        <p>filler filler filler</p>
      </div> `,
  );
}

document.querySelector("form").addEventListener("submit", function (event) {
  event.preventDefault();
  let x = document.querySelector("#coupon");
  console.log(x.value);
  x.value = "";
});


let cart = [];

let buttons = document.querySelectorAll(".card-btn");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let card = button.parentElement;

        let name = card.querySelector("h2").textContent;

        let price = parseFloat(
            card.querySelector("p").textContent.replace("$", "").replace(",", "")
        );

        cart.push({ name: name, price: price });

        displayCart();

    });

});


function displayCart() {

    let cartItems = document.getElementById("cart-items");

    let totalDisplay = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {

        let p = document.createElement("p");

        p.textContent = item.name + " - $" + item.price.toFixed(2);

        let remove = document.createElement("button");

        remove.textContent = "Remove";

        remove.addEventListener("click", function() {

            cart.splice(index, 1);

            displayCart();

        });

        p.appendChild(remove);

        cartItems.appendChild(p);

        total += item.price;

    });

    totalDisplay.textContent = total.toFixed(2);

}


// Checkout
document.getElementById("checkout-btn").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

    } else {

        alert("Thank you for your purchase!");

        cart = [];

        displayCart();

    }

});