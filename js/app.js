/**
 * DBSLagosFashion - Global Application Controller
 * Manages Cart, Lite-Mode Data Saver, Toast Alerts, and PWA Integration
 */

// Initialize Cart State from localStorage
let cart = JSON.parse(localStorage.getItem('dbs_cart')) || [];
let activeCoupon = JSON.parse(localStorage.getItem('dbs_coupon')) || null;

// DOM Ready initialization
document.addEventListener('DOMContentLoaded', () => {
    initLiteMode();
    updateCartBadges();
    registerServiceWorker();
    initMobileNavActiveState();
});

/* ==========================================================================
   Cart Management
   ========================================================================== */

function addToCart(productId, size = 'M', color = null, qty = 1) {
    const product = getProductById(productId);
    if (!product) {
        showToast("Product not found", "error");
        return;
    }

    const selectedColor = color || (product.colors && product.colors[0] ? product.colors[0].name : "Standard");
    const selectedSize = size || (product.sizes && product.sizes[0] ? product.sizes[0] : "One Size");

    // Check if item already exists in cart with same size and color
    const existingIndex = cart.findIndex(item => 
        item.productId === product.id && 
        item.size === selectedSize && 
        item.color === selectedColor
    );

    if (existingIndex > -1) {
        cart[existingIndex].qty += parseInt(qty, 10);
    } else {
        cart.push({
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: selectedSize,
            color: selectedColor,
            qty: parseInt(qty, 10)
        });
    }

    saveCart();
    updateCartBadges();
    showToast(`Added ${qty}x ${product.name} to your bag!`);

    // If on cart page, re-render
    if (typeof renderCartPage === 'function') {
        renderCartPage();
    }
}

function removeFromCart(index) {
    if (index >= 0 && index < cart.length) {
        const removedItem = cart[index];
        cart.splice(index, 1);
        saveCart();
        updateCartBadges();
        showToast(`Removed ${removedItem.name}`);
        if (typeof renderCartPage === 'function') {
            renderCartPage();
        }
    }
}

function updateCartQuantity(index, newQty) {
    newQty = parseInt(newQty, 10);
    if (newQty <= 0) {
        removeFromCart(index);
        return;
    }
    if (cart[index]) {
        cart[index].qty = newQty;
        saveCart();
        updateCartBadges();
        if (typeof renderCartPage === 'function') {
            renderCartPage();
        }
    }
}

function clearCart() {
    cart = [];
    activeCoupon = null;
    localStorage.removeItem('dbs_cart');
    localStorage.removeItem('dbs_coupon');
    updateCartBadges();
}

function saveCart() {
    localStorage.setItem('dbs_cart', JSON.stringify(cart));
}

function getCartCount() {
    return cart.reduce((total, item) => total + item.qty, 0);
}

function getCartSubtotal() {
    return cart.reduce((total, item) => total + (item.price * item.qty), 0);
}

function getCartDiscount() {
    const subtotal = getCartSubtotal();
    if (!activeCoupon) return 0;
    if (activeCoupon.type === 'percent') {
        return (subtotal * activeCoupon.value) / 100;
    }
    if (activeCoupon.type === 'fixed') {
        return Math.min(activeCoupon.value, subtotal);
    }
    return 0;
}

function updateCartBadges() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = getCartCount();
    badges.forEach(badge => {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    });
}

/* ==========================================================================
   Coupon System
   ========================================================================== */

const AVAILABLE_COUPONS = {
    'LAGOS10': { code: 'LAGOS10', type: 'percent', value: 10, desc: '10% Launch Discount' },
    'EKO2026': { code: 'EKO2026', type: 'fixed', value: 5000, desc: 'â‚¦5,000 Off Orders over â‚¦40,000' }
};

function applyCoupon(code) {
    const cleanCode = code.trim().toUpperCase();
    if (AVAILABLE_COUPONS[cleanCode]) {
        activeCoupon = AVAILABLE_COUPONS[cleanCode];
        localStorage.setItem('dbs_coupon', JSON.stringify(activeCoupon));
        showToast(`Coupon "${cleanCode}" applied: ${activeCoupon.desc}`);
        return { success: true, coupon: activeCoupon };
    } else {
        showToast(`Invalid coupon code. Try "LAGOS10"`, 'error');
        return { success: false, message: 'Invalid code' };
    }
}

function removeCoupon() {
    activeCoupon = null;
    localStorage.removeItem('dbs_coupon');
    showToast('Coupon removed');
}

/* ==========================================================================
   Lite-Mode / Data Saver Toggle
   ========================================================================== */

function initLiteMode() {
    const isLite = localStorage.getItem('dbs_lite_mode') === 'true';
    if (isLite) {
        document.body.classList.add('lite-mode');
        updateLiteModeButtons(true);
    }
}

function toggleLiteMode() {
    const isCurrentlyLite = document.body.classList.contains('lite-mode');
    if (isCurrentlyLite) {
        document.body.classList.remove('lite-mode');
        localStorage.setItem('dbs_lite_mode', 'false');
        updateLiteModeButtons(false);
        showToast("Standard Mode enabled");
    } else {
        document.body.classList.add('lite-mode');
        localStorage.setItem('dbs_lite_mode', 'true');
        updateLiteModeButtons(true);
        showToast("Lite Data-Saver Mode active (saves up to 70% data)");
    }
}

function updateLiteModeButtons(isLite) {
    const buttons = document.querySelectorAll('.data-saver-pill, .lite-toggle-btn');
    buttons.forEach(btn => {
        if (isLite) {
            btn.innerHTML = `<span>ðŸŸ¢</span> <span>Data-Saver: ON</span>`;
        } else {
            btn.innerHTML = `<span>âš¡</span> <span>Data-Saver: OFF</span>`;
        }
    });
}

/* ==========================================================================
   WhatsApp Instant Order Helper
   ========================================================================== */

function openWhatsAppOrder(productName = null, productPrice = null) {
    const lagosHotline = "2348030009988"; // Official Studio WhatsApp
    let text = "";
    if (productName) {
        text = `Hello DBSLagosFashion! I want to order the "${productName}" (${formatNaira(productPrice)}). Please check availability and sizing.`;
    } else if (cart.length > 0) {
        const itemsList = cart.map(item => `- ${item.qty}x ${item.name} (Size: ${item.size}, Color: ${item.color})`).join('%0A');
        text = `Hello DBSLagosFashion! I have a shopping bag on your website:%0A${itemsList}%0A%0ASubtotal: ${formatNaira(getCartSubtotal())}. Please help me complete this order!`;
    } else {
        text = "Hello DBSLagosFashion! I would like to make an inquiry about your ready-to-wear collections.";
    }

    const whatsappUrl = `https://wa.me/${lagosHotline}?text=${text}`;
    window.open(whatsappUrl, '_blank');
}

/* ==========================================================================
   Toast Notification System
   ========================================================================== */

function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    
    let icon = 'âœ¨';
    if (type === 'error') icon = 'âš ï¸';
    if (type === 'info') icon = 'â„¹ï¸';

    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

/* ==========================================================================
   Mobile Nav Active State
   ========================================================================== */

function initMobileNavActiveState() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.bottom-nav-item, .nav-link');
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && (href === currentPath || (currentPath === '' && href === 'index.html'))) {
            item.classList.add('active');
        }
    });
}

/* ==========================================================================
   PWA Service Worker Registration
   ========================================================================== */

function registerServiceWorker() {
    // Only register service worker over HTTP/HTTPS protocols (browsers restrict SW on file://)
    if ('serviceWorker' in navigator && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js')
                .then(reg => console.log('DBSLagos PWA Service Worker Registered', reg.scope))
                .catch(err => console.log('Service Worker Failed', err));
        });
    }
}

