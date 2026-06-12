let cartCount = 0;


const cartDisplay = document.getElementById("cart-count");
const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {
    button.addEventListener("click", function () {
        cartCount++;
        cartDisplay.textContent = cartCount;
    });
});


const buttons = document.querySelectorAll(".category-btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
    });
});