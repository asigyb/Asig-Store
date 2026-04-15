// Get saved cart count (or start at 0)
let cartCount = localStorage.getItem("cartCount") || 0;

// Select cart display
const cartDisplay = document.querySelector(".cart");

// Show cart value on page load
cartDisplay.textContent = "🛒 " + cartCount;

// Add to cart function
function addToCart() {
    cartCount++;

    // Save to localStorage
    localStorage.setItem("cartCount", cartCount);

    // Update UI
    cartDisplay.textContent = "🛒 " + cartCount;

    // Small feedback animation
    cartDisplay.style.transform = "scale(1.2)";
    setTimeout(() => {
        cartDisplay.style.transform = "scale(1)";
    }, 200);
}

// Attach event listeners to NEW cards
document.querySelectorAll(".product-card button").forEach(button => {
    button.addEventListener("click", addToCart);
});

