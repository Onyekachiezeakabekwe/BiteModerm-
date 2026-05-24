const addButtons = document.querySelectorAll(".add-btn");
const cartCount = document.getElementById("cart-count");

let count = 0;

addButtons.forEach(button => {

  button.addEventListener("click", () => {

    count++;

    cartCount.innerText = count;

  });

});