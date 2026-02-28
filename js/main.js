/**
 * DOCTOR - Premium Mobile Store
 * Main JavaScript Module
 */

// ============================================
// Authentication Check
// ============================================

/**
 * Check if user is logged in
 * Redirects to login page if not authenticated
 */
function checkAuth() {
    const isLoggedIn = localStorage.getItem('doctor_logged_in');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Allow access to login page without auth
    if (currentPage === 'login.html' || currentPage === '') {
        return;
    }
    
    // Redirect to login if not authenticated
    if (!isLoggedIn) {
        window.location.href = 'login.html';
    }
}

// Run auth check on page load
checkAuth();

// ============================================
// Navbar Functionality
// ============================================

/**
 * Initialize navbar scroll effect
 */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/**
 * Initialize mobile menu toggle
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');
    
    if (!menuBtn) return;
    
    // Create mobile menu elements if they don't exist
    if (!mobileNav) {
        createMobileMenu();
    }
    
    menuBtn.addEventListener('click', () => {
        const nav = document.querySelector('.mobile-nav');
        const overlay = document.querySelector('.mobile-menu-overlay');
        
        menuBtn.classList.toggle('active');
        nav?.classList.toggle('active');
        overlay?.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = menuBtn.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking on overlay
    document.querySelector('.mobile-menu-overlay')?.addEventListener('click', closeMobileMenu);
    
    // Close menu when clicking on a link
    document.querySelectorAll('.mobile-nav-list a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
}

/**
 * Create mobile menu HTML structure
 */
function createMobileMenu() {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'mobile-menu-overlay';
    document.body.appendChild(overlay);
    
    // Create mobile nav
    const mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    
    // Get current page for active state
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    mobileNav.innerHTML = `
        <div class="mobile-nav-header">
            <img src="فوتو1 لوجو.png" alt="Doctor">
            <span>Doctor</span>
        </div>
        <ul class="mobile-nav-list">
            <li>
                <a href="index.html" class="${currentPage === 'index.html' ? 'active' : ''}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                        <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                    الرئيسية
                </a>
            </li>
            <li>
                <a href="sales.html" class="${currentPage === 'sales.html' ? 'active' : ''}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <path d="M16 10a4 4 0 01-8 0"/>
                    </svg>
                    المبيعات
                </a>
            </li>
            <li>
                <a href="software.html" class="${currentPage === 'software.html' ? 'active' : ''}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
                        <rect x="9" y="9" width="6" height="6"/>
                        <line x1="9" y1="1" x2="9" y2="4"/>
                        <line x1="15" y1="1" x2="15" y2="4"/>
                        <line x1="9" y1="20" x2="9" y2="23"/>
                        <line x1="15" y1="20" x2="15" y2="23"/>
                        <line x1="20" y1="9" x2="23" y2="9"/>
                        <line x1="20" y1="14" x2="23" y2="14"/>
                        <line x1="1" y1="9" x2="4" y2="9"/>
                        <line x1="1" y1="14" x2="4" y2="14"/>
                    </svg>
                    البرمجة
                </a>
            </li>
            <li>
                <a href="maintenance.html" class="${currentPage === 'maintenance.html' ? 'active' : ''}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
                    </svg>
                    الصيانة
                </a>
            </li>
            <li>
                <a href="about.html" class="${currentPage === 'about.html' ? 'active' : ''}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="12" y1="16" x2="12" y2="12"/>
                        <line x1="12" y1="8" x2="12.01" y2="8"/>
                    </svg>
                    من نحن
                </a>
            </li>
            <li>
                <a href="cart.html" class="${currentPage === 'cart.html' ? 'active' : ''}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <path d="M16 10a4 4 0 01-8 0"/>
                    </svg>
                    السلة
                </a>
            </li>
        </ul>
        <div class="mobile-nav-footer">
            <div class="mobile-nav-contact">
                <a href="tel:+96891234567">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                    +968 9123 4567
                </a>
                <a href="mailto:info@doctor.om">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    info@doctor.om
                </a>
            </div>
        </div>
    `;
    
    document.body.appendChild(mobileNav);
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');
    
    menuBtn?.classList.remove('active');
    mobileNav?.classList.remove('active');
    mobileOverlay?.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// Scroll Animations
// ============================================

/**
 * Initialize scroll animations using Intersection Observer
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale');
    
    if (animatedElements.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));
}

// ============================================
// 3D Phone Interaction
// ============================================

/**
 * Initialize 3D phone mouse interaction
 */
function init3DPhone() {
    const phone3d = document.querySelector('.phone-3d');
    const container = document.querySelector('.phone-3d-container');
    
    if (!phone3d || !container) return;
    
    // Check if touch device
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;
    
    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        const rotateY = (mouseX / rect.width) * 30;
        const rotateX = -(mouseY / rect.height) * 30;
        
        phone3d.style.animation = 'none';
        phone3d.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });
    
    container.addEventListener('mouseleave', () => {
        phone3d.style.animation = 'phoneFloat 6s ease-in-out infinite';
        phone3d.style.transform = '';
    });
}

// ============================================
// Cart Counter
// ============================================

/**
 * Update cart counter in navbar
 */
function updateCartCounter() {
    const cart = JSON.parse(localStorage.getItem('doctor_cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const counter = document.querySelector('.cart-count');
    if (counter) {
        counter.textContent = totalItems;
        counter.style.display = totalItems > 0 ? 'flex' : 'none';
        
        // Animate counter on change
        if (totalItems > 0) {
            counter.classList.add('animate-cart-bounce');
            setTimeout(() => counter.classList.remove('animate-cart-bounce'), 500);
        }
    }
}

// ============================================
// Notification System
// ============================================

/**
 * Show notification toast
 * @param {string} title - Notification title
 * @param {string} message - Notification message
 * @param {string} type - Notification type (success, error, info)
 */
function showNotification(title, message, type = 'success') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    const iconMap = {
        success: '✓',
        error: '✕',
        info: 'ℹ'
    };
    
    const colorMap = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6'
    };
    
    notification.innerHTML = `
        <div class="notification-icon" style="background: ${colorMap[type]}">
            ${iconMap[type]}
        </div>
        <div class="notification-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('hide');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// Admin Button
// ============================================

/**
 * Initialize admin floating button
 */
function initAdminButton() {
    const adminBtn = document.querySelector('.admin-float-btn');
    if (!adminBtn) return;
    
    adminBtn.addEventListener('click', () => {
        const modal = document.getElementById('admin-modal');
        if (modal) {
            modal.classList.add('active');
        }
    });
}

/**
 * Initialize admin password modal
 */
function initAdminModal() {
    const modal = document.getElementById('admin-modal');
    if (!modal) return;
    
    const closeBtn = modal.querySelector('.modal-close');
    const submitBtn = modal.querySelector('#admin-submit');
    const passwordInput = modal.querySelector('#admin-password');
    
    // Close modal
    closeBtn?.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // Submit password
    submitBtn?.addEventListener('click', () => {
        const password = passwordInput?.value;
        
        if (password === 'admin123') {
            window.location.href = 'admin.html';
        } else {
            const modalContent = modal.querySelector('.modal');
            modalContent.classList.add('shake');
            passwordInput.value = '';
            
            setTimeout(() => {
                modalContent.classList.remove('shake');
            }, 500);
        }
    });
    
    // Submit on Enter key
    passwordInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            submitBtn.click();
        }
    });
}

// ============================================
// Logout Functionality
// ============================================

/**
 * Initialize logout button
 */
function initLogout() {
    const logoutBtn = document.querySelector('.logout-btn');
    if (!logoutBtn) return;
    
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('doctor_logged_in');
        localStorage.removeItem('doctor_user');
        window.location.href = 'login.html';
    });
}

// ============================================
// Initialize Everything
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileMenu();
    initScrollAnimations();
    init3DPhone();
    updateCartCounter();
    initAdminButton();
    initAdminModal();
    initLogout();
});

// Export functions for use in other modules
window.DoctorApp = {
    showNotification,
    updateCartCounter,
    checkAuth
};
