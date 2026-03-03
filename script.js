/* MEENAKSHI MANPANDAM - JAVASCRIPT LOGIC */

// 1. STATE LIVES HERE (No products array needed anymore!)
let cart = JSON.parse(localStorage.getItem('meenakshiCart')) || [];

// 2. DOM LOAD EVENT
document.addEventListener("DOMContentLoaded", () => {
    updateCartUI();
    handleScrollAnimation();
});

// 3. FILTERING (Now controls the HTML directly)
function filterProducts(category) {
    document.getElementById('category-filter').value = category;
    
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'flex'; // Uses flex to maintain alignment
            setTimeout(() => card.classList.add('visible'), 50);
        } else {
            card.style.display = 'none';
            card.classList.remove('visible');
        }
    });

    const colSection = document.getElementById('collection');
    if (colSection) {
        window.scrollTo({ top: colSection.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
}

// 4. CART LOGIC (Pulls image directly from HTML button click)
function addToCart(id, name, price, btnElement) {
    // Magic! This finds the image link right from the HTML product card
    const imageSrc = btnElement.closest('.product-card').querySelector('img').src;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, image: imageSrc, quantity: 1 });
    }

    saveCart(); 
    updateCartUI(); 
    toggleCart(true); 
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart(); 
    updateCartUI();
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else { 
            saveCart(); 
            updateCartUI(); 
        }
    }
}

function saveCart() { 
    localStorage.setItem('meenakshiCart', JSON.stringify(cart)); 
}

// 5. CART UI RENDERING
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-total-price').innerText = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const cartItems = document.getElementById('cart-items');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart-msg">Your cart is empty. Add some authentic clay pottery!</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-item-actions">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                     <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
}

// 6. SIDEBAR TOGGLE
function toggleCart(show) {
    document.getElementById('cart-sidebar').classList.toggle('open', show);
    document.getElementById('cart-overlay').classList.toggle('show', show);
    document.body.style.overflow = show ? 'hidden' : '';
}

document.getElementById('cart-btn').addEventListener('click', () => toggleCart(true));
if (document.getElementById('close-cart')) document.getElementById('close-cart').addEventListener('click', () => toggleCart(false));
document.getElementById('cart-overlay').addEventListener('click', () => toggleCart(false));

// 7. SCROLL EFFECTS
window.addEventListener('scroll', handleScrollAnimation);
function handleScrollAnimation() {
    document.querySelectorAll('.fade-in').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 80) el.classList.add('visible');
    });
}