/**
 * DOCTOR - Premium Mobile Store
 * Admin Dashboard Module (Simulation)
 */

// ============================================
// Admin Data Management
// ============================================

const PRODUCTS_KEY = 'doctor_admin_products';

// Default products
const defaultProducts = [
    {
        id: 'iphone-17-pro',
        name: 'iPhone 17 Pro Max',
        category: 'new',
        price: 650.000,
        image: 'assets/images/iphone-17-pro.png',
        specs: '256GB - تيتانيوم أرجواني'
    },
    {
        id: 'samsung-s25',
        name: 'Samsung Galaxy S25 Ultra',
        category: 'new',
        price: 580.000,
        image: 'assets/images/samsung-s25.png',
        specs: '512GB - تيتانيوم أسود'
    },
    {
        id: 'iphone-16-pro',
        name: 'iPhone 16 Pro',
        category: 'new',
        price: 520.000,
        image: 'assets/images/iphone-16-pro.png',
        specs: '256GB - تيتانيوم طبيعي'
    },
    {
        id: 'samsung-fold',
        name: 'Samsung Galaxy Z Fold 6',
        category: 'new',
        price: 750.000,
        image: 'assets/images/samsung-fold.png',
        specs: '512GB - فانتوم بلاك'
    },
    {
        id: 'iphone-15',
        name: 'iPhone 15',
        category: 'new',
        price: 380.000,
        image: 'assets/images/iphone-15.png',
        specs: '128GB - أزرق'
    },
    {
        id: 'samsung-a55',
        name: 'Samsung Galaxy A55',
        category: 'new',
        price: 180.000,
        image: 'assets/images/samsung-a55.png',
        specs: '256GB - ليلكي'
    },
    {
        id: 'used-iphone-14',
        name: 'iPhone 14 Pro (مستعمل)',
        category: 'used',
        price: 280.000,
        image: 'assets/images/iphone-16-pro.png',
        specs: '128GB - حالة ممتازة'
    },
    {
        id: 'used-samsung-s23',
        name: 'Samsung S23 Ultra (مستعمل)',
        category: 'used',
        price: 320.000,
        image: 'assets/images/samsung-s25.png',
        specs: '256GB - حالة جيدة'
    }
];

/**
 * Get products from localStorage
 * @returns {Array} Products array
 */
function getAdminProducts() {
    const stored = localStorage.getItem(PRODUCTS_KEY);
    return stored ? JSON.parse(stored) : [...defaultProducts];
}

/**
 * Save products to localStorage
 * @param {Array} products - Products array
 */
function saveAdminProducts(products) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

// ============================================
// Admin Dashboard Rendering
// ============================================

/**
 * Initialize admin dashboard
 */
function initAdminDashboard() {
    renderAdminStats();
    renderAdminProducts();
    initAdminForms();
}

/**
 * Render admin statistics
 */
function renderAdminStats() {
    const products = getAdminProducts();
    const newProducts = products.filter(p => p.category === 'new');
    const usedProducts = products.filter(p => p.category === 'used');
    const cart = JSON.parse(localStorage.getItem('doctor_cart') || '[]');
    
    // Update stats
    const statsContainer = document.querySelector('.admin-stats');
    if (statsContainer) {
        statsContainer.innerHTML = `
            <div class="stat-card">
                <div class="stat-icon">📱</div>
                <div class="stat-value">${products.length}</div>
                <div class="stat-label">إجمالي المنتجات</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">✨</div>
                <div class="stat-value">${newProducts.length}</div>
                <div class="stat-label">جديد</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">🔄</div>
                <div class="stat-value">${usedProducts.length}</div>
                <div class="stat-label">مستعمل</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">🛒</div>
                <div class="stat-value">${cart.length}</div>
                <div class="stat-label">في السلة</div>
            </div>
        `;
    }
}

/**
 * Render admin products table
 */
function renderAdminProducts() {
    const products = getAdminProducts();
    const tbody = document.querySelector('.admin-products-table tbody');
    
    if (!tbody) return;
    
    tbody.innerHTML = products.map(product => `
        <tr data-id="${product.id}">
            <td>
                <img src="${product.image}" alt="${product.name}" class="admin-product-img">
            </td>
            <td>${product.name}</td>
            <td>${product.specs}</td>
            <td>
                <span class="badge badge-${product.category}">
                    ${product.category === 'new' ? 'جديد' : 'مستعمل'}
                </span>
            </td>
            <td>${product.price.toFixed(3)} ر.ع</td>
            <td>
                <button class="admin-btn admin-btn-edit" onclick="editProduct('${product.id}')">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                </button>
                <button class="admin-btn admin-btn-delete" onclick="deleteProduct('${product.id}')">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                    </svg>
                </button>
            </td>
        </tr>
    `).join('');
}

/**
 * Initialize admin forms
 */
function initAdminForms() {
    // Add product form
    const addForm = document.getElementById('add-product-form');
    addForm?.addEventListener('submit', handleAddProduct);
    
    // Edit product form
    const editForm = document.getElementById('edit-product-form');
    editForm?.addEventListener('submit', handleEditProduct);
    
    // Image preview
    const imageInput = document.getElementById('product-image');
    imageInput?.addEventListener('change', previewImage);
    
    // Cancel buttons
    document.querySelectorAll('.btn-cancel').forEach(btn => {
        btn.addEventListener('click', closeModals);
    });
}

// ============================================
// Product CRUD Operations
// ============================================

/**
 * Handle add product form submission
 * @param {Event} e - Form event
 */
function handleAddProduct(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    const newProduct = {
        id: 'prod-' + Date.now(),
        name: formData.get('name'),
        specs: formData.get('specs'),
        category: formData.get('category'),
        price: parseFloat(formData.get('price')),
        image: formData.get('image') || 'assets/images/iphone-17-pro.png'
    };
    
    const products = getAdminProducts();
    products.push(newProduct);
    saveAdminProducts(products);
    
    // Update UI
    renderAdminProducts();
    renderAdminStats();
    closeModals();
    form.reset();
    
    // Show notification
    if (window.DoctorApp) {
        window.DoctorApp.showNotification('تم الإضافة', 'تم إضافة المنتج بنجاح', 'success');
    }
}

/**
 * Handle edit product form submission
 * @param {Event} e - Form event
 */
function handleEditProduct(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const productId = formData.get('id');
    
    const products = getAdminProducts();
    const index = products.findIndex(p => p.id === productId);
    
    if (index !== -1) {
        products[index] = {
            ...products[index],
            name: formData.get('name'),
            specs: formData.get('specs'),
            category: formData.get('category'),
            price: parseFloat(formData.get('price'))
        };
        
        saveAdminProducts(products);
        renderAdminProducts();
        renderAdminStats();
        closeModals();
        
        if (window.DoctorApp) {
            window.DoctorApp.showNotification('تم التحديث', 'تم تحديث المنتج بنجاح', 'success');
        }
    }
}

/**
 * Edit product - open edit modal
 * @param {string} productId - Product ID
 */
function editProduct(productId) {
    const products = getAdminProducts();
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    // Populate edit form
    const form = document.getElementById('edit-product-form');
    if (form) {
        form.querySelector('[name="id"]').value = product.id;
        form.querySelector('[name="name"]').value = product.name;
        form.querySelector('[name="specs"]').value = product.specs;
        form.querySelector('[name="category"]').value = product.category;
        form.querySelector('[name="price"]').value = product.price;
    }
    
    // Show modal
    const modal = document.getElementById('edit-product-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

/**
 * Delete product
 * @param {string} productId - Product ID
 */
function deleteProduct(productId) {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;
    
    const products = getAdminProducts().filter(p => p.id !== productId);
    saveAdminProducts(products);
    
    renderAdminProducts();
    renderAdminStats();
    
    if (window.DoctorApp) {
        window.DoctorApp.showNotification('تم الحذف', 'تم حذف المنتج بنجاح', 'success');
    }
}

/**
 * Toggle product category (new/used)
 * @param {string} productId - Product ID
 */
function toggleProductCategory(productId) {
    const products = getAdminProducts();
    const product = products.find(p => p.id === productId);
    
    if (product) {
        product.category = product.category === 'new' ? 'used' : 'new';
        saveAdminProducts(products);
        renderAdminProducts();
        renderAdminStats();
    }
}

// ============================================
// Modal Management
// ============================================

/**
 * Open add product modal
 */
function openAddModal() {
    const modal = document.getElementById('add-product-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

/**
 * Close all modals
 */
function closeModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.classList.remove('active');
    });
}

/**
 * Preview uploaded image
 * @param {Event} e - Change event
 */
function previewImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
        const preview = document.querySelector('.image-preview');
        if (preview) {
            preview.src = event.target.result;
            preview.style.display = 'block';
        }
    };
    reader.readAsDataURL(file);
}

// ============================================
// Initialize
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initAdminDashboard();
});

// Export functions
window.AdminModule = {
    getAdminProducts,
    saveAdminProducts,
    editProduct,
    deleteProduct,
    toggleProductCategory,
    openAddModal,
    closeModals
};
