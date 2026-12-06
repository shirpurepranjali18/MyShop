// ================= CART =================

let cartCount = 0;

const cartButtons = document.querySelectorAll(".product-card button");

cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        alert("Product added to cart!");

        updateCart();

    });

});


// Update cart number

function updateCart() {

    const cartLink = document.querySelector('a[href="cart.html"]');

    if (cartLink) {
        cartLink.innerHTML = "Cart 🛒 (" + cartCount + ")";
    }

}


// ================= SHOP NOW =================

const shopButton = document.querySelector(".shop-btn");

if (shopButton) {

    shopButton.addEventListener("click", function() {

        alert("Welcome to MyShop! 🛍️");

    });

}


// ================= NEWSLETTER =================

const newsletterForm = document.querySelector(".newsletter form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = newsletterForm.querySelector("input").value;

        if (email === "") {

            alert("Please enter your email address.");

        } else {

            alert("Thank you for subscribing! ❤️");

            newsletterForm.reset();

        }

    });

}


// ================= PRODUCT HOVER MESSAGE =================

const products = document.querySelectorAll(".product-card");

products.forEach(function(product) {

    product.addEventListener("mouseenter", function() {

        product.style.transform = "translateY(-10px)";

    });

    product.addEventListener("mouseleave", function() {

        product.style.transform = "translateY(0)";

    });

});


// ================= WELCOME MESSAGE =================

window.addEventListener("load", function() {

    console.log("Welcome to MyShop!");

});