// On initialise Stripe avec TA clé publique (tu l'obtiendras sur le site Stripe)
const stripe = Stripe('pk_test_51SxfnLQw3qB7KVm4k07H8WtpNsZGeapwV9BZoK7AseLf1NwRE2f24tHHAeXNgyjBjysmBCgIpwEGdcpRDT87C5cr00EigUdnWB');

const products = [
    { id: 1, name: "Oil Dispenser Seasoning Accessories", price: 12.99, category: "kitchen", image: "https://imgs.search.brave.com/eJp1CPe02AgQ_RzGQ8PndYSjY5lePifY289dKxDazTg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFQR2dULU84K0wu/anBn" },
    { id: 2, name: "Magnetic Phone Holder", price: 19.99, category: "electronics", image: "https://imgs.search.brave.com/TO8_wX99yOzmsf6Jn3Grwc1U6QL4TkFU4FOmBI4nR3g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFrbmN5WG5yTUwu/anBn" },
    { id: 3, name: "LED Strip Lights", price: 25.99, category: "electronics", image: "https://imgs.search.brave.com/AA9rjmiIzMhA5eeN18LSZlGCqzoI1BpSGP1uWP2Ugt0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzF2Z1FWTkM1RUwu/anBn" },
    { id: 4, name: "Foldable Hair Straightener", price: 29.99, category: "electronics", image: "https://imgs.search.brave.com/Z9PvUSiWmgFZof_ppWOQYBc3UIZsCihLo9q_qHnaazA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtbmEuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzYxV2swTEFkRTZM/LmpwZw" },
    { id: 5, name: "Mini Waffle Maker", price: 24.99, category: "kitchen", image: "https://images.unsplash.com/photo-1612224143892-2182f813b3cb?auto=format&fit=crop&w=500&q=60" },
    { id: 6, name: "Reusable Silicone Food Bags", price: 15.99, category: "kitchen", image: "https://images.unsplash.com/photo-1600181959095-4ed6b02a9899?auto=format&fit=crop&w=500&q=60" },
    { id: 7, name: "LED Ring Light with Tripod", price: 39.99, category: "electronics", image: "https://images.unsplash.com/photo-1617638962080-07e58b8d0c64?auto=format&fit=crop&w=500&q=60" },
    { id: 8, name: "Cute Cartoon T-Shirt", price: 19.99, category: "clothing", image: "https://images.unsplash.com/photo-1520975698514-123c8f4a6c2b?auto=format&fit=crop&w=500&q=60" },
    { id: 9, name: "Funny Socks Pack", price: 9.99, category: "clothing", image: "https://imgs.search.brave.com/EJj9PciBFHJjMg_07XGagSkzjH4PAnCPhld16qTcqgg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWc0/LmRocmVzb3VyY2Uu/Y29tLzMwMHgzMDAv/ZjMvYWxidS95cy90/LzE3L2YzZDQzMjJm/LWIzZDQtNGNiYS04/NDE1LWI3YmMwMGQ1/YzgzMC5qcGc" },
    { id: 10, name: "Portable Blender", price: 29.99, category: "kitchen", image: "https://imgs.search.brave.com/gOQgl1S6rDcvB7A28iKUVSVBs2A4xRwa-7UIi_nos0Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hZS1w/aWMtYTEuYWxpZXhw/cmVzcy1tZWRpYS5j/b20va2YvU2ZiNDM5/MDdkYzhjYjQ4ZGJi/ZWNhZjc4YjE0MTFl/Zjhhay5qcGdfNDgw/eDQ4MHE3NS5qcGdf/LmF2aWY" }
];

const hotDeals = [1, 2, 10];
let cart = [];
let index = 0;

// ===== RENDER PRODUCTS =====
function renderProducts() {
    const grid = document.getElementById("product-grid");
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;
    grid.innerHTML = "";
    products
        .filter(p => (category === "all" || p.category === category) && p.name.toLowerCase().includes(search))
        .forEach(p => {
            grid.innerHTML += `
<div class="product-card">
<img src="${p.image}">
<h3>${p.name}</h3>
<p>$${p.price}</p>
<button onclick="addToCart(${p.id})">Add to Cart</button>
</div>
`;
        });
}

// ===== HOT DEALS =====
function renderHotDeals() {
    const track = document.getElementById("hot-deals-track");
    track.innerHTML = "";
    hotDeals.forEach(id => {
        const p = products.find(x => x.id === id);
        track.innerHTML += `
<div class="deal-card">
<img src="${p.image}">
<h3>${p.name}</h3>
<p>$${p.price}</p>
<button onclick="addToCart(${p.id})">Add to Cart</button>
</div>
`;
    });
}

// ===== CART =====
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const item = cart.find(c => c.id === id);
    if (item) item.quantity++;
    else cart.push({ ...product, quantity: 1 });
    updateCartUI();
    showCartNotification();
}

function updateCartUI() {
    const items = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");
    const countEl = document.getElementById("cart-count");
    items.innerHTML = "";
    let total = 0;
    cart.forEach(it => {
        total += it.price * it.quantity;
        items.innerHTML += `
<div class="cart-item">
<span>${it.name} x${it.quantity}</span>
<div>
<button onclick="changeQuantity(${it.id},-1)">-</button>
<button onclick="changeQuantity(${it.id},1)">+</button>
</div>
</div>
`;
    });
    totalEl.textContent = total.toFixed(2);
    countEl.textContent = cart.reduce((a, b) => a + b.quantity, 0);
}

function changeQuantity(id, delta) {
    const it = cart.find(c => c.id === id);
    if (!it) return; it.quantity += delta;
    if (it.quantity <= 0) cart = cart.filter(c => c.id !== id);
    updateCartUI();
}

function openCart() { document.getElementById("cart-popup").style.display = "block"; }
function closeCart() { document.getElementById("cart-popup").style.display = "none"; }

// ===== STRIPE CHECKOUT (MODIFIÉ) =====
document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // On envoie le panier au serveur Node.js
    fetch('/create-checkout-session', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            items: cart // On envoie les produits du panier
        }),
    })
    .then(response => response.json())
    .then(session => {
        // Redirection vers Stripe
        return stripe.redirectToCheckout({ sessionId: session.id });
    })
    .catch(error => {
        console.error('Erreur:', error);
        alert("Payment error, please check the console.");
    });
});

// ===== CART NOTIFICATION =====
function showCartNotification() {
    const notif = document.getElementById("cart-notification");
    notif.style.display = "block";
    setTimeout(() => { notif.style.display = "none"; }, 1500);
}

// ===== CAROUSEL & UTILS =====
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
prevBtn.addEventListener("click", () => {
    index = Math.max(index - 1, 0);
    document.getElementById("hot-deals-track").style.transform = `translateX(-${index * 240}px)`;
});
nextBtn.addEventListener("click", () => {
    const track = document.getElementById("hot-deals-track");
    index = Math.min(index + 1, track.children.length - 3);
    track.style.transform = `translateX(-${index * 240}px)`;
});

const btn = document.getElementById("backToTop");
window.onscroll = () => { btn.style.display = document.documentElement.scrollTop > 300 ? "block" : "none"; }
function scrollToTop() { window.scrollTo({ top: 0, behavior: "smooth" }); }

document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderHotDeals();
});