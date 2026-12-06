
/* ==============================
   MYSHOP - COMPLETE JAVASCRIPT
============================== */

// Demo Login Credentials
const DEMO_EMAIL = "demo@myshop.com";
const DEMO_PASSWORD = "Shop@123";

// 1. CART STORAGE

function getCart() {
    try {
        return JSON.parse(localStorage.getItem("myShopCart")) || [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("myShopCart", JSON.stringify(cart));
}

// 2. UPDATE CART COUNT

function updateCartCount() {
    const cart = getCart();

    const count = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    document.querySelectorAll('a[href="cart.html"]').forEach(function(link) {
        link.textContent = "Cart (" + count + ")";
    });
}

// 3. ADD TO CART

document.addEventListener("click", function(event) {

    const button = event.target.closest(
        ".product-card button, [data-add-to-cart]"
    );

    if (!button) return;

    const card = button.closest(".product-card") ||
                 button.closest("[data-product]");

    if (!card) return;

    const name = card.querySelector("h3")?.textContent.trim();

    const priceText = card.querySelector(".price")?.textContent ||
                      card.querySelector("[data-price]")?.textContent ||
                      "";

    const price = Number(priceText.replace(/[^\d.]/g, ""));

    const image = card.querySelector("img")?.getAttribute("src") || "";

    if (!name || !price || price <= 0) {
        alert("Product details are missing!");
        return;
    }

    const cart = getCart();

    const existing = cart.find(function(item) {
        return item.name === name;
    });

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    saveCart(cart);
    updateCartCount();

    alert(name + " added to cart! 🛒");

});

// 4. DISPLAY CART

function displayCart() {

    const cartContainer = document.getElementById("cartItems");
    const totalElement = document.getElementById("cartTotal");

    if (!cartContainer || !totalElement) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty. Start shopping!</p>";
        totalElement.textContent = "₹0";
        return;
    }

    cartContainer.innerHTML = "";

    cart.forEach(function(item, index) {

        const row = document.createElement("div");
        row.className = "cart-item";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        image.width = 100;

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + item.price;

        const quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + item.quantity;

        const subtotal = document.createElement("p");
        subtotal.textContent = "Subtotal: ₹" +
            (item.price * item.quantity).toFixed(2);

        // Increase Quantity

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.type = "button";

        increase.addEventListener("click", function() {
            const updatedCart = getCart();
            updatedCart[index].quantity++;
            saveCart(updatedCart);
            displayCart();
            updateCartCount();
        });

        // Decrease Quantity

        const decrease = document.createElement("button");
        decrease.textContent = "-";
        decrease.type = "button";

        decrease.addEventListener("click", function() {
            const updatedCart = getCart();

            if (updatedCart[index].quantity > 1) {
                updatedCart[index].quantity--;
            } else {
                updatedCart.splice(index, 1);
            }

            saveCart(updatedCart);
            displayCart();
            updateCartCount();
        });

        // Remove Product

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.type = "button";

        removeButton.addEventListener("click", function() {
            const updatedCart = getCart();
            updatedCart.splice(index, 1);
            saveCart(updatedCart);
            displayCart();
            updateCartCount();
        });

        details.append(
            name,
            price,
            quantity,
            subtotal,
            increase,
            decrease,
            removeButton
        );

        row.append(image, details);
        cartContainer.appendChild(row);

    });

    const total = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    totalElement.textContent = "₹" + total.toFixed(2);
}

// 5. LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {

            localStorage.setItem("myShopLoggedIn", "true");
            localStorage.setItem("myShopUser", email);

            alert("Login successful! Welcome to MyShop 🎉");

            window.location.href = "index.html";

        } else {

            alert("Invalid email or password!");

        }

    });

}

// 6. LOGOUT

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", function() {

        localStorage.removeItem("myShopLoggedIn");
        localStorage.removeItem("myShopUser");

        alert("You have logged out!");

        window.location.href = "index.html";

    });

}

// 7. NEWSLETTER

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value.trim();

        if (!emailInput.checkValidity()) {
            alert("Please enter a valid email address!");
            return;
        }

        const subscribers = JSON.parse(
            localStorage.getItem("myShopSubscribers") || "[]"
        );

        if (subscribers.includes(email)) {
            alert("This email is already subscribed!");
            return;
        }

        subscribers.push(email);

        localStorage.setItem(
            "myShopSubscribers",
            JSON.stringify(subscribers)
        );

        alert("Thank you for subscribing! ❤️");

        newsletterForm.reset();

    });

}

// 8. CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        alert("Thank you for contacting MyShop! Message received.");

        contactForm.reset();

    });

}

// 9. PRODUCT SEARCH

const searchForm = document.getElementById("searchForm");

if (searchForm) {

    searchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const searchInput = document.getElementById("searchInput");

        if (!searchInput) return;

        const query = searchInput.value.trim().toLowerCase();

        const products = document.querySelectorAll(".product-card");

        if (products.length === 0) {
            alert("No products available on this page to search.");
            return;
        }

        let found = false;

        products.forEach(function(product) {

            const name = product.querySelector("h3")?.textContent.toLowerCase() || "";

            const matches = name.includes(query);

            product.style.display = matches ? "" : "none";

            if (matches) found = true;

        });

        if (!found) {
            alert("No matching products found!");
        }

    });

}

// 10. INITIALIZE

document.addEventListener("DOMContentLoaded", function() {

    updateCartCount();
    displayCart();

    console.log("MyShop JavaScript loaded successfully!");

});
// 4. LOAD PRODUCTS FROM DATABASE

fetch("/api/products")
    .then(response => response.json())
    .then(products => {

        const container = document.getElementById("productsContainer");

        if (!container) return;

        container.innerHTML = "";

        products.forEach(product => {

            const card = document.createElement("div");
            card.className = "product-card";
            card.dataset.category = product.category.toLowerCase();

            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <button type="button">Add to Cart</button>
            `;

            container.appendChild(card);

        });

    })
    .catch(error => {
        console.error("Error loading products:", error);
    });
    // USER REGISTRATION

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;

        try {

            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            alert(data.message);

            if (response.ok) {
                registerForm.reset();
            }

        } catch (error) {
            alert("Registration failed. Please try again!");
            console.error(error);
        }

    });

}
// PRODUCT SEARCH

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function() {

        const searchValue = searchInput.value.toLowerCase();

        const products = document.querySelectorAll(".product-card");

        products.forEach(function(product) {

            const productName = product.querySelector("h3").textContent.toLowerCase();

            if (productName.includes(searchValue)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

    });

}
// CATEGORY FILTER

const categoryFilter = document.getElementById("categoryFilter");

if (categoryFilter) {

    categoryFilter.addEventListener("change", function() {

        const selectedCategory = categoryFilter.value.toLowerCase();

        const products = document.querySelectorAll(".product-card");

        products.forEach(function(product) {

            const category = product.dataset.category;

            if (selectedCategory === "all" ||
                category === selectedCategory) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

}
// PRICE SORTING

const sortPrice = document.getElementById("sortPrice");

if (sortPrice) {

    sortPrice.addEventListener("change", function() {

        const container = document.getElementById("productsContainer");

        const products = Array.from(
            container.querySelectorAll(".product-card")
        );

        products.sort(function(a, b) {

            const priceA = Number(
                a.querySelector(".price").textContent.replace(/[^\d.]/g, "")
            );

            const priceB = Number(
                b.querySelector(".price").textContent.replace(/[^\d.]/g, "")
            );

            if (sortPrice.value === "low-high") {
                return priceA - priceB;
            }

            if (sortPrice.value === "high-low") {
                return priceB - priceA;
            }

            return 0;

        });

        products.forEach(function(product) {
            container.appendChild(product);
        });

    });

}