/**
 * DOCTOR - Premium Mobile Store
 * Login Module
 */

// ============================================
// Login Form Handling
// ============================================

/**
 * Initialize login form
 */
function initLoginForm() {
    const form = document.getElementById('login-form');
    if (!form) return;
    
    form.addEventListener('submit', handleLogin);
}

/**
 * Handle login form submission
 * @param {Event} e - Form submit event
 */
function handleLogin(e) {
    e.preventDefault();
    
    const nameInput = document.getElementById('user-name');
    const phoneInput = document.getElementById('user-phone');
    const submitBtn = document.getElementById('login-submit');
    
    const name = nameInput?.value.trim();
    const phone = phoneInput?.value.trim();
    
    // Clear previous errors
    clearErrors();
    
    // Validate inputs
    let isValid = true;
    
    if (!name || name.length < 2) {
        showError(nameInput, 'الرجاء إدخال الاسم (حرفين على الأقل)');
        isValid = false;
    }
    
    if (!phone || !validatePhone(phone)) {
        showError(phoneInput, 'الرجاء إدخال رقم هاتف صحيح');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Simulate processing delay
    setTimeout(() => {
        // Save user data
        const userData = {
            name: name,
            phone: phone,
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('doctor_user', JSON.stringify(userData));
        localStorage.setItem('doctor_logged_in', 'true');
        
        // Send WhatsApp notification
        sendWhatsAppNotification(name, phone);
        
        // Show welcome animation then redirect
        showWelcomeAnimation(name);
        
    }, 1500);
}

/**
 * Validate phone number
 * Supports international formats
 * @param {string} phone - Phone number
 * @returns {boolean} Is valid
 */
function validatePhone(phone) {
    // Remove all non-digit characters except +
    const cleaned = phone.replace(/[^\d+]/g, '');
    
    // Check if it starts with + and has 8-15 digits
    // Or starts with digit and has 7-15 digits
    const phoneRegex = /^(\+?[\d]{8,15})$/;
    
    return phoneRegex.test(cleaned);
}

/**
 * Show error message for input
 * @param {HTMLElement} input - Input element
 * @param {string} message - Error message
 */
function showError(input, message) {
    if (!input) return;
    
    input.classList.add('error');
    
    // Remove existing error
    const existingError = input.parentElement.querySelector('.error-message');
    if (existingError) existingError.remove();
    
    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        ${message}
    `;
    
    input.parentElement.appendChild(errorDiv);
}

/**
 * Clear all error messages
 */
function clearErrors() {
    document.querySelectorAll('.form-input.error').forEach(input => {
        input.classList.remove('error');
    });
    
    document.querySelectorAll('.error-message').forEach(error => {
        error.remove();
    });
}

/**
 * Send WhatsApp notification for new user
 * @param {string} name - User name
 * @param {string} phone - User phone
 */
function sendWhatsAppNotification(name, phone) {
    const message = `مرحبًا 👋\nتسجيل مستخدم جديد:\n\nالاسم: ${name}\nرقم الهاتف: ${phone}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/96877805006?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
}

/**
 * Show welcome animation
 * @param {string} name - User name
 */
function showWelcomeAnimation(name) {
    const loginCard = document.querySelector('.login-card');
    
    // Fade out login card
    loginCard.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    loginCard.style.opacity = '0';
    loginCard.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        // Create welcome screen
        const welcomeDiv = document.createElement('div');
        welcomeDiv.className = 'welcome-screen';
        welcomeDiv.innerHTML = `
            <div class="welcome-content">
                <img src="فوتو1 لوجو.png" alt="Doctor" class="welcome-logo">
                <h2>أهلاً بك، ${name}!</h2>
                <p>جاري تحويلك إلى المتجر...</p>
                <div class="welcome-spinner"></div>
            </div>
        `;
        
        // Add welcome styles
        welcomeDiv.style.cssText = `
            position: fixed;
            inset: 0;
            background: var(--color-bg-primary, #0a0a0a);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.5s ease;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            .welcome-content {
                text-align: center;
                animation: fadeInUp 0.5s ease;
            }
            .welcome-logo {
                width: 120px;
                height: auto;
                margin-bottom: 2rem;
                filter: drop-shadow(0 0 30px rgba(139, 92, 246, 0.5));
                animation: pulse 2s ease infinite;
            }
            .welcome-content h2 {
                font-size: 2rem;
                margin-bottom: 1rem;
                background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }
            .welcome-content p {
                color: #a1a1aa;
                margin-bottom: 2rem;
            }
            .welcome-spinner {
                width: 50px;
                height: 50px;
                border: 3px solid rgba(139, 92, 246, 0.2);
                border-top-color: #8b5cf6;
                border-radius: 50%;
                animation: spinner 1s linear infinite;
                margin: 0 auto;
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes fadeInUp {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            @keyframes spinner {
                to { transform: rotate(360deg); }
            }
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(welcomeDiv);
        
        // Hide original login card
        loginCard.style.display = 'none';
        
        // Redirect after animation
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        
    }, 500);
}

/**
 * Check if already logged in
 */
function checkAlreadyLoggedIn() {
    const isLoggedIn = localStorage.getItem('doctor_logged_in');
    
    if (isLoggedIn) {
        // Already logged in, redirect to homepage
        window.location.href = 'index.html';
    }
}

/**
 * Initialize phone input formatting
 */
function initPhoneInput() {
    const phoneInput = document.getElementById('user-phone');
    if (!phoneInput) return;
    
    phoneInput.addEventListener('input', (e) => {
        // Allow only digits, spaces, and +
        let value = e.target.value.replace(/[^\d+\s]/g, '');
        
        // Ensure + only appears at the start
        if (value.indexOf('+') > 0) {
            value = value.replace(/\+/g, '');
        }
        
        e.target.value = value;
    });
}

// ============================================
// Initialize
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    checkAlreadyLoggedIn();
    initLoginForm();
    initPhoneInput();
});

// Export functions
window.LoginModule = {
    handleLogin,
    validatePhone,
    showError,
    clearErrors
};
