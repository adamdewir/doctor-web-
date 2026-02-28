/**
 * DOCTOR - Premium Mobile Store
 * Global Search Module
 */

// ============================================
// Search Data
// ============================================

// Products data
const searchProducts = [
    {
        id: 'iphone-17-pro',
        name: 'iPhone 17 Pro Max',
        category: 'new',
        price: 650.000,
        image: 'assets/images/iphone-17-pro.png',
        specs: '256GB - تيتانيوم أرجواني',
        type: 'product'
    },
    {
        id: 'samsung-s25',
        name: 'Samsung Galaxy S25 Ultra',
        category: 'new',
        price: 580.000,
        image: 'assets/images/samsung-s25.png',
        specs: '512GB - تيتانيوم أسود',
        type: 'product'
    },
    {
        id: 'iphone-16-pro',
        name: 'iPhone 16 Pro',
        category: 'new',
        price: 520.000,
        image: 'assets/images/iphone-16-pro.png',
        specs: '256GB - تيتانيوم طبيعي',
        type: 'product'
    },
    {
        id: 'samsung-fold',
        name: 'Samsung Galaxy Z Fold 6',
        category: 'new',
        price: 750.000,
        image: 'assets/images/samsung-fold.png',
        specs: '512GB - فانتوم بلاك',
        type: 'product'
    },
    {
        id: 'iphone-15',
        name: 'iPhone 15',
        category: 'new',
        price: 380.000,
        image: 'assets/images/iphone-15.png',
        specs: '128GB - أزرق',
        type: 'product'
    },
    {
        id: 'samsung-a55',
        name: 'Samsung Galaxy A55',
        category: 'new',
        price: 180.000,
        image: 'assets/images/samsung-a55.png',
        specs: '256GB - ليلكي',
        type: 'product'
    },
    {
        id: 'used-iphone-14',
        name: 'iPhone 14 Pro (مستعمل)',
        category: 'used',
        price: 280.000,
        image: 'assets/images/iphone-16-pro.png',
        specs: '128GB - حالة ممتازة',
        type: 'product'
    },
    {
        id: 'used-samsung-s23',
        name: 'Samsung S23 Ultra (مستعمل)',
        category: 'used',
        price: 320.000,
        image: 'assets/images/samsung-s25.png',
        specs: '256GB - حالة جيدة',
        type: 'product'
    }
];

// Services data
const searchServices = [
    {
        id: 'screen-repair',
        name: 'إصلاح شاشة الهاتف',
        price: 'من 30 ر.ع',
        image: 'assets/images/repair-service.png',
        specs: 'تغيير شاشات أصلية',
        type: 'service',
        page: 'maintenance.html'
    },
    {
        id: 'battery-replacement',
        name: 'تغيير بطارية',
        price: 'من 15 ر.ع',
        image: 'assets/images/repair-service.png',
        specs: 'بطاريات أصلية مع ضمان',
        type: 'service',
        page: 'maintenance.html'
    },
    {
        id: 'software-install',
        name: 'تثبيت البرامج',
        price: 'من 5 ر.ع',
        image: 'assets/images/software-service.png',
        specs: 'تثبيت التطبيقات والألعاب',
        type: 'service',
        page: 'software.html'
    },
    {
        id: 'data-recovery',
        name: 'استعادة البيانات',
        price: 'من 25 ر.ع',
        image: 'assets/images/software-service.png',
        specs: 'استرجاع الصور والملفات',
        type: 'service',
        page: 'software.html'
    },
    {
        id: 'unlock-service',
        name: 'فك قفل الهاتف',
        price: 'من 20 ر.ع',
        image: 'assets/images/software-service.png',
        specs: 'فك قفل iCloud وشبكة',
        type: 'service',
        page: 'software.html'
    }
];

// Combine all searchable items
const allSearchItems = [...searchProducts, ...searchServices];

// ============================================
// Search Functions
// ============================================

/**
 * Initialize search functionality
 */
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchResults = document.querySelector('.search-results');
    
    if (!searchInput || !searchResults) return;
    
    // Input event for live search
    searchInput.addEventListener('input', debounce((e) => {
        const query = e.target.value.trim();
        
        if (query.length < 2) {
            hideSearchResults();
            return;
        }
        
        performSearch(query);
    }, 300));
    
    // Focus event
    searchInput.addEventListener('focus', () => {
        const query = searchInput.value.trim();
        if (query.length >= 2) {
            performSearch(query);
        }
    });
    
    // Close search on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            hideSearchResults();
        }
    });
    
    // Keyboard navigation
    searchInput.addEventListener('keydown', handleSearchKeyboard);
}

/**
 * Perform search
 * @param {string} query - Search query
 */
function performSearch(query) {
    const searchResults = document.querySelector('.search-results');
    
    // Filter items
    const results = allSearchItems.filter(item => {
        const searchText = `${item.name} ${item.specs}`.toLowerCase();
        return searchText.includes(query.toLowerCase());
    });
    
    // Render results
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="search-no-results">
                <p>لا توجد نتائج لـ "${query}"</p>
            </div>
        `;
    } else {
        searchResults.innerHTML = results.map(item => `
            <div class="search-result-item" data-id="${item.id}" data-type="${item.type}">
                <img src="${item.image}" alt="${item.name}">
                <div class="search-result-info">
                    <h4>${item.name}</h4>
                    <p>${typeof item.price === 'number' ? item.price.toFixed(3) + ' ر.ع' : item.price}</p>
                </div>
            </div>
        `).join('');
        
        // Add click handlers
        searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const id = item.dataset.id;
                const result = allSearchItems.find(i => i.id === id);
                
                if (result) {
                    if (result.type === 'product') {
                        // Navigate to sales page with product highlight
                        window.location.href = `sales.html?product=${result.id}`;
                    } else if (result.type === 'service') {
                        // Navigate to service page
                        window.location.href = result.page || 'software.html';
                    }
                }
            });
        });
    }
    
    // Show results
    searchResults.classList.add('active');
}

/**
 * Hide search results
 */
function hideSearchResults() {
    const searchResults = document.querySelector('.search-results');
    if (searchResults) {
        searchResults.classList.remove('active');
    }
}

/**
 * Handle keyboard navigation in search
 * @param {KeyboardEvent} e - Keyboard event
 */
function handleSearchKeyboard(e) {
    const searchResults = document.querySelector('.search-results');
    const items = searchResults?.querySelectorAll('.search-result-item');
    
    if (!items || items.length === 0) return;
    
    let activeIndex = Array.from(items).findIndex(item => item.classList.contains('active'));
    
    switch (e.key) {
        case 'ArrowDown':
            e.preventDefault();
            activeIndex = activeIndex < items.length - 1 ? activeIndex + 1 : 0;
            updateActiveItem(items, activeIndex);
            break;
            
        case 'ArrowUp':
            e.preventDefault();
            activeIndex = activeIndex > 0 ? activeIndex - 1 : items.length - 1;
            updateActiveItem(items, activeIndex);
            break;
            
        case 'Enter':
            e.preventDefault();
            if (activeIndex >= 0) {
                items[activeIndex].click();
            }
            break;
            
        case 'Escape':
            hideSearchResults();
            break;
    }
}

/**
 * Update active search item
 * @param {NodeList} items - Search result items
 * @param {number} index - Active index
 */
function updateActiveItem(items, index) {
    items.forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });
    
    // Scroll into view
    items[index]?.scrollIntoView({ block: 'nearest' });
}

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================
// Initialize
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initSearch();
});

// Export functions
window.SearchModule = {
    performSearch,
    hideSearchResults,
    allSearchItems
};
