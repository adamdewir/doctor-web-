/**
 * DOCTOR - Premium Mobile Store
 * Shopping Cart Module
 */

// ============================================
// Cart Data Management
// ============================================

const CART_KEY = 'doctor_cart';

/**
 * Get cart from localStorage
 * @returns {Array} Cart items
 */
function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

/**
 * Save cart to localStorage
 * @param {Array} cart - Cart items
 */
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCounter();
}

/**
 * Add item to cart
 * @param {Object} product - Product to add
 */
function addToCart(product) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart(cart);
    
    // Show notification
    if (window.DoctorApp) {
        window.DoctorApp.showNotification(
            'تمت الإضافة',
            `تم إضافة ${product.name} إلى السلة`,
            'success'
        );
    }
}

/**
 * Remove item from cart
 * @param {string} productId - Product ID to remove
 */
function removeFromCart(productId) {
    const cart = getCart().filter(item => item.id !== productId);
    saveCart(cart);
    renderCart();
}

/**
 * Update item quantity
 * @param {string} productId - Product ID
 * @param {number} quantity - New quantity
 */
function updateQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        item.quantity = quantity;
        saveCart(cart);
        renderCart();
    }
}

/**
 * Clear entire cart
 */
function clearCart() {
    localStorage.removeItem(CART_KEY);
    updateCartCounter();
    renderCart();
}

/**
 * Get cart total
 * @returns {number} Total price
 */
function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Get cart items count
 * @returns {number} Total items count
 */
function getCartItemsCount() {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// ============================================
// Cart Page Rendering
// ============================================

/**
 * Render cart items on cart page
 */
function renderCart() {
    const cartContainer = document.querySelector('.cart-items');
    const cartSummary = document.querySelector('.cart-summary');
    
    if (!cartContainer) return;
    
    const cart = getCart();
    
    if (cart.length === 0) {
        renderEmptyCart(cartContainer);
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }
    
    // Render cart items
    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-specs">${item.specs || ''}</p>
                <p class="cart-item-price">${formatPrice(item.price)} ر.ع</p>
            </div>
            <div class="cart-item-actions">
                <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                    </svg>
                    حذف
                </button>
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Render summary
    if (cartSummary) {
        cartSummary.style.display = 'block';
        renderCartSummary(cartSummary);
    }
}

/**
 * Render empty cart state
 * @param {HTMLElement} container - Container element
 */
function renderEmptyCart(container) {
    container.innerHTML = `
        <div class="empty-cart">
            <div class="empty-cart-icon">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
            </div>
            <h2>السلة فارغة</h2>
            <p>لم تقم بإضافة أي منتجات إلى السلة بعد</p>
            <a href="sales.html" class="btn btn-primary btn-lg">تصفح المنتجات</a>
        </div>
    `;
}

/**
 * Render cart summary
 * @param {HTMLElement} container - Summary container
 */
function renderCartSummary(container) {
    const cart = getCart();
    const subtotal = getCartTotal();
    const shipping = subtotal > 50 ? 0 : 3;
    const total = subtotal + shipping;
    
    const title = container.querySelector('.cart-summary-title');
    
    container.innerHTML = `
        <h3 class="cart-summary-title">ملخص الطلب</h3>
        <div class="summary-row">
            <span>المجموع الفرعي (${getCartItemsCount()} منتج)</span>
            <span>${formatPrice(subtotal)} ر.ع</span>
        </div>
        <div class="summary-row">
            <span>الشحن</span>
            <span>${shipping === 0 ? 'مجاني' : formatPrice(shipping) + ' ر.ع'}</span>
        </div>
        <div class="summary-row total">
            <span>الإجمالي</span>
            <span class="price">${formatPrice(total)} ر.ع</span>
        </div>
        <button class="btn btn-primary btn-lg" onclick="checkout()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            اطلب الآن
        </button>
        <p class="cart-note">
            سيتم إرسال طلبك عبر واتساب للتأكيد
        </p>
    `;
}

// ============================================
// Checkout
// ============================================

/**
 * Process checkout - Send order via WhatsApp
 */
function checkout() {
    const cart = getCart();
    
    if (cart.length === 0) {
        if (window.DoctorApp) {
            window.DoctorApp.showNotification('السلة فارغة', 'الرجاء إضافة منتجات أولاً', 'error');
        }
        return;
    }
    
    const user = JSON.parse(localStorage.getItem('doctor_user') || '{}');
    const subtotal = getCartTotal();
    const shipping = subtotal > 50 ? 0 : 3;
    const total = subtotal + shipping;
    
    // Build order message
    let message = 'مرحبًا 👋\n\n';
    message += 'طلب جديد من متجر Doctor:\n\n';
    message += '━━━━━━━━━━━━━━━━━━━━━\n\n';
    
    // Add customer info
    message += `👤 العميل: ${user.name || 'غير معروف'}\n`;
    message += `📱 الهاتف: ${user.phone || 'غير معروف'}\n\n`;
    message += '━━━━━━━━━━━━━━━━━━━━━\n\n';
    
    // Add products
    message += '📦 المنتجات:\n\n';
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name}\n`;
        message += `   الكمية: ${item.quantity}\n`;
        message += `   السعر: ${formatPrice(item.price * item.quantity)} ر.ع\n\n`;
    });
    
    message += '━━━━━━━━━━━━━━━━━━━━━\n\n';
    
    // Add totals
    message += `المجموع الفرعي: ${formatPrice(subtotal)} ر.ع\n`;
    message += `الشحن: ${shipping === 0 ? 'مجاني' : formatPrice(shipping) + ' ر.ع'}\n`;
    message += `الإجمالي: ${formatPrice(total)} ر.ع\n\n`;
    message += '━━━━━━━━━━━━━━━━━━━━━\n\n';
    message += 'شكراً لاختياركم Doctor 🙏';
    
    // Encode and open WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/96877805006?text=${encodedMessage}`;
    
    // Clear cart after order
    clearCart();
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
}

// ============================================
// Product Page Functions
// ============================================

/**
 * Initialize add to cart buttons on product pages
 */
function initAddToCartButtons() {
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const product = {
                id: btn.dataset.id,
                name: btn.dataset.name,
                price: parseFloat(btn.dataset.price),
                image: btn.dataset.image,
                specs: btn.dataset.specs || ''
            };
            
            addToCart(product);
        });
    });
}

// ============================================
// Utility Functions
// ============================================

/**
 * Format price with commas
 * @param {number} price - Price to format
 * @returns {string} Formatted price
 */
function formatPrice(price) {
    return price.toFixed(3).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Update cart counter in navbar
 */
function updateCartCounter() {
    const count = getCartItemsCount();
    const counter = document.querySelector('.cart-count');
    
    if (counter) {
        counter.textContent = count;
        counter.style.display = count > 0 ? 'flex' : 'none';
    }
}

// ============================================
// Initialize
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    initAddToCartButtons();
    updateCartCounter();
});

// Export functions
window.CartModule = {
    getCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    checkout,
    formatPrice
};
