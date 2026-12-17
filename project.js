const products = [
    { name: "Essential Tee", price: 29 },
    { name: "Graphic Tee", price: 35 },
    { name: "Urban Jacket", price: 89 },
    { name: "Classic Denim", price: 59 },
    { name: "Core Hoodie", price: 65 },
    { name: "Relaxed Pants", price: 55 },
    { name: "Minimal Coat", price: 110 },
    { name: "Daily Shirt", price: 39 },
    { name: "Signature Cap", price: 25 },
    { name: "Street Cargo", price: 69 },
    { name: "Night Layer", price: 79 },
    { name: "Daily Backpack", price: 49 },
    { name: "Shadow Tee", price: 32 },
    { name: "Urban Essential", price: 39 },
    { name: "Mono Sweatshirt", price: 59 },
    { name: "Studio Hoodie", price: 72 },
    { name: "Wide Leg Denim", price: 64 },
    { name: "Utility Vest", price: 75 },
    { name: "Everyday Tote", price: 29 },
    { name: "Track Jacket", price: 84 }
];

let cart = [];

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        productCards.forEach(card => {
            card.style.display =
                filter === "all" || card.dataset.category === filter
                    ? "block"
                    : "none";
        });
    });
});

document.querySelectorAll(".add-button").forEach(button => {
    button.addEventListener("click", () => {
        const productId = Number(button.dataset.product);

        if (!Number.isInteger(productId) || !products[productId]) return;

        cart.push({
            ...products[productId],
            id: Date.now() + Math.random()
        });

        updateCart();

        button.textContent = "ADDED ✓";

        setTimeout(() => {
            button.textContent = "ADD TO BAG +";
        }, 1000);
    });
});

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartCount || !cartTotal) return;

    cartCount.textContent = cart.length;

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = "€" + total;

    if (cart.length === 0) {
        cartItems.textContent = "Your bag is empty.";
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-item";

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("strong");
        name.textContent = item.name;

        const price = document.createElement("span");
        price.textContent = "€" + item.price;

        info.append(name, price);

        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.textContent = "REMOVE";

        remove.addEventListener("click", () => {
            cart = cart.filter(product => product.id !== item.id);
            updateCart();
        });

        div.append(info, remove);
        cartItems.appendChild(div);
    });
}

const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const cartButton = document.getElementById("cartButton");
const closeCartButton = document.getElementById("closeCart");

function openCart() {
    if (cartPanel) cartPanel.classList.add("open");
    if (cartOverlay) cartOverlay.classList.add("show");
}

function closeCart() {
    if (cartPanel) cartPanel.classList.remove("open");
    if (cartOverlay) cartOverlay.classList.remove("show");
}

if (cartButton) {
    cartButton.addEventListener("click", openCart);
}

if (closeCartButton) {
    closeCartButton.addEventListener("click", closeCart);
}

if (cartOverlay) {
    cartOverlay.addEventListener("click", closeCart);
}

const menuButton = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuButton && navbar) {
    menuButton.addEventListener("click", () => {
        navbar.classList.toggle("open");
    });

    navbar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("open");
        });
    });
}

const checkoutButton = document.getElementById("checkoutButton");

if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your shopping bag is empty!");
            return;
        }

        alert(
            "Thank you for exploring NEXORA!\n\n" +
            "This is a demo store. Online payment is not connected yet."
        );
    });
}