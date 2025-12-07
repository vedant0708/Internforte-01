// Product Data
const products = [
    // Electronics Category
    {
        id: 1,
        name: "Wireless Headphones Pro",
        category: "electronics",
        price: 199.99,
        originalPrice: 249.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Ccircle cx='100' cy='100' r='50' fill='%233498db'/%3E%3Crect x='80' y='70' width='40' height='60' fill='%232c3e50'/%3E%3C/svg%3E",
        description: "Premium wireless headphones with noise cancellation and 30-hour battery life",
        rating: 4.8,
        reviews: 256,
        inStock: true,
        specs: {
            "Battery Life": "30 hours",
            "Connectivity": "Bluetooth 5.0",
            "Noise Cancellation": "Active",
            "Weight": "250g"
        }
    },
    {
        id: 2,
        name: "Smart Watch Ultra",
        category: "electronics",
        price: 349.99,
        originalPrice: 399.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Crect x='60' y='60' width='80' height='80' rx='10' fill='%2327ae60'/%3E%3Ccircle cx='100' cy='100' r='5' fill='%23f39c12'/%3E%3C/svg%3E",
        description: "Feature-rich smartwatch with health tracking, GPS, and always-on display",
        rating: 4.6,
        reviews: 189,
        inStock: true,
        specs: {
            "Display": "1.4 inch AMOLED",
            "Battery": "5 days",
            "Water Resistance": "5 ATM",
            "Colors": "Black, Silver, Gold"
        }
    },
    {
        id: 3,
        name: "USB-C Hub Pro",
        category: "accessories",
        price: 79.99,
        originalPrice: 99.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Crect x='40' y='80' width='120' height='40' fill='%23e74c3c' rx='5'/%3E%3Ccircle cx='60' cy='100' r='6' fill='%23ecf0f1'/%3E%3Ccircle cx='100' cy='100' r='6' fill='%23ecf0f1'/%3E%3Ccircle cx='140' cy='100' r='6' fill='%23ecf0f1'/%3E%3C/svg%3E",
        description: "7-in-1 USB-C hub with multiple ports for connectivity and charging",
        rating: 4.5,
        reviews: 342,
        inStock: true,
        specs: {
            "Ports": "7-in-1",
            "Max Output": "100W",
            "Material": "Aluminum Alloy",
            "Compatibility": "Universal USB-C"
        }
    },
    {
        id: 4,
        name: "Laptop Stand",
        category: "accessories",
        price: 49.99,
        originalPrice: 69.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Crect x='60' y='50' width='80' height='60' fill='%238e44ad'/%3E%3Crect x='50' y='130' width='100' height='10' fill='%235d3a1a'/%3E%3Crect x='55' y='140' width='90' height='5' fill='%235d3a1a'/%3E%3C/svg%3E",
        description: "Adjustable aluminum laptop stand for ergonomic viewing",
        rating: 4.7,
        reviews: 428,
        inStock: true,
        specs: {
            "Angle": "Adjustable 0-60°",
            "Max Load": "15 kg",
            "Material": "Aluminum",
            "Compatibility": "Universal 10-17 inch"
        }
    },
    {
        id: 5,
        name: "Mechanical Keyboard RGB",
        category: "electronics",
        price: 129.99,
        originalPrice: 169.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Crect x='30' y='70' width='140' height='60' fill='%23000' rx='5'/%3E%3Crect x='40' y='80' width='8' height='8' fill='%23ff00ff'/%3E%3Crect x='55' y='80' width='8' height='8' fill='%2300ff00'/%3E%3Crect x='70' y='80' width='8' height='8' fill='%2300ffff'/%3E%3Crect x='40' y='100' width='8' height='8' fill='%23ffff00'/%3E%3Crect x='55' y='100' width='8' height='8' fill='%23ff0000'/%3E%3Crect x='70' y='100' width='8' height='8' fill='%23ff00ff'/%3E%3C/svg%3E",
        description: "Mechanical gaming keyboard with RGB lighting and mechanical switches",
        rating: 4.9,
        reviews: 512,
        inStock: true,
        specs: {
            "Switch Type": "Cherry MX",
            "Lighting": "RGB",
            "Key Layout": "Full",
            "Connection": "USB/Wireless"
        }
    },
    {
        id: 6,
        name: "Portable SSD 1TB",
        category: "electronics",
        price: 89.99,
        originalPrice: 129.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Crect x='60' y='70' width='80' height='60' fill='%239b59b6' rx='8'/%3E%3Crect x='70' y='100' width='60' height='3' fill='%23ecf0f1'/%3E%3C/svg%3E",
        description: "Fast 1TB portable SSD with USB-C connectivity for on-the-go storage",
        rating: 4.7,
        reviews: 634,
        inStock: true,
        specs: {
            "Capacity": "1TB",
            "Speed": "1050 MB/s",
            "Interface": "USB 3.1 Type-C",
            "Size": "Compact"
        }
    },
    {
        id: 7,
        name: "Tech T-Shirt",
        category: "clothing",
        price: 24.99,
        originalPrice: 34.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Cpath d='M100 40 L70 60 L70 120 Q70 140 85 150 L100 160 L115 150 Q130 140 130 120 L130 60 Z' fill='%231abc9c'/%3E%3Crect x='55' y='65' width='25' height='40' fill='%231abc9c'/%3E%3Crect x='120' y='65' width='25' height='40' fill='%231abc9c'/%3E%3Ccircle cx='85' cy='75' r='3' fill='%23f39c12'/%3E%3Ccircle cx='115' cy='75' r='3' fill='%23f39c12'/%3E%3C/svg%3E",
        description: "Comfortable cotton tech-themed t-shirt for developers and tech enthusiasts",
        rating: 4.3,
        reviews: 145,
        inStock: true,
        specs: {
            "Material": "100% Cotton",
            "Sizes": "XS-XXL",
            "Colors": "Blue, Black, Gray",
            "Care": "Machine wash"
        }
    },
    {
        id: 8,
        name: "Programming Hoodie",
        category: "clothing",
        price: 44.99,
        originalPrice: 59.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Cpath d='M100 30 L60 50 L60 140 Q60 160 80 170 L100 175 L120 170 Q140 160 140 140 L140 50 Z' fill='%234a235a'/%3E%3Crect x='75' y='45' width='50' height='35' fill='%232c3e50' rx='3'/%3E%3Crect x='45' y='70' width='30' height='50' fill='%234a235a'/%3E%3Crect x='125' y='70' width='30' height='50' fill='%234a235a'/%3E%3C/svg%3E",
        description: "Warm and comfortable hoodie perfect for coding sessions and tech meetups",
        rating: 4.6,
        reviews: 287,
        inStock: false,
        specs: {
            "Material": "Cotton-Polyester Blend",
            "Sizes": "XS-3XL",
            "Pockets": "Kangaroo",
            "Colors": "Black, Dark Gray"
        }
    },
    {
        id: 9,
        name: "Wireless Charger",
        category: "accessories",
        price: 34.99,
        originalPrice: 49.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Ccircle cx='100' cy='110' r='40' fill='%23f39c12'/%3E%3Ccircle cx='100' cy='110' r='30' fill='%232c3e50'/%3E%3Cpath d='M95 100 L100 105 L105 100' stroke='%23f39c12' stroke-width='2' fill='none'/%3E%3C/svg%3E",
        description: "Fast wireless charging pad compatible with all Qi-enabled devices",
        rating: 4.4,
        reviews: 523,
        inStock: true,
        specs: {
            "Power": "15W Fast Charge",
            "Compatibility": "Qi Standard",
            "Input": "USB-C",
            "LED Indicator": "Yes"
        }
    },
    {
        id: 10,
        name: "Blue Light Glasses",
        category: "accessories",
        price: 59.99,
        originalPrice: 89.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Ccircle cx='75' cy='100' r='25' fill='%23e74c3c' opacity='0.7'/%3E%3Ccircle cx='125' cy='100' r='25' fill='%23e74c3c' opacity='0.7'/%3E%3Crect x='95' y='95' width='10' height='10' fill='%232c3e50'/%3E%3C/svg%3E",
        description: "Blue light filtering glasses to reduce eye strain during long screen time",
        rating: 4.5,
        reviews: 198,
        inStock: true,
        specs: {
            "Lens Type": "Anti-Blue Light",
            "Styles": "Modern, Classic",
            "UV Protection": "100% UVA/UVB",
            "Material": "TR-90 Frame"
        }
    },
    {
        id: 11,
        name: "4K Webcam Pro",
        category: "electronics",
        price: 149.99,
        originalPrice: 199.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Crect x='50' y='65' width='100' height='70' fill='%23000' rx='5'/%3E%3Ccircle cx='100' cy='100' r='25' fill='%231abc9c'/%3E%3Ccircle cx='100' cy='100' r='15' fill='%23000'/%3E%3C/svg%3E",
        description: "Professional 4K webcam with built-in microphone and automatic focus",
        rating: 4.8,
        reviews: 421,
        inStock: true,
        specs: {
            "Resolution": "4K (2160p)",
            "Frame Rate": "30fps",
            "Microphone": "Built-in",
            "Compatibility": "Universal USB"
        }
    },
    {
        id: 12,
        name: "Desk Lamp LED",
        category: "accessories",
        price: 54.99,
        originalPrice: 74.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%232c3e50' width='200' height='200'/%3E%3Crect x='80' y='50' width='40' height='80' fill='%23f39c12' rx='3'/%3E%3Crect x='70' y='130' width='60' height='8' fill='%235d3a1a'/%3E%3Ccircle cx='100' cy='140' r='15' fill='%235d3a1a'/%3E%3C/svg%3E",
        description: "Adjustable LED desk lamp with touch control and multiple brightness levels",
        rating: 4.7,
        reviews: 356,
        inStock: true,
        specs: {
            "Power": "9W LED",
            "Brightness": "Adjustable",
            "Color Temperature": "6500K Daylight",
            "Control": "Touch Dimming"
        }
    }
];

// State Management
let currentFilters = {
    category: 'all',
    minPrice: 0,
    maxPrice: 2000,
    inStockOnly: false
};

let currentSort = 'default';
let filteredProducts = [...products];

// Shopping Cart
const cart = {
    items: [],
    
    load() {
        const saved = localStorage.getItem('cart');
        this.items = saved ? JSON.parse(saved) : [];
        this.updateBadge();
    },
    
    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
        this.updateBadge();
    },
    
    add(product, quantity) {
        quantity = parseInt(quantity) || 1;
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...product,
                quantity: quantity
            });
        }
        this.save();
    },
    
    remove(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
    },
    
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, parseInt(quantity));
            this.save();
        }
    },
    
    getTotal() {
        return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },
    
    getCount() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    },
    
    updateBadge() {
        const badge = document.getElementById('cart-count');
        if (badge) {
            badge.textContent = this.getCount();
        }
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    cart.load();
    displayProducts(products);
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Category Filter
    document.querySelectorAll('input[name="category"]').forEach(radio => {
        radio.addEventListener('change', function(e) {
            currentFilters.category = e.target.value;
            applyFilters();
        });
    });

    // Price Filter
    document.getElementById('apply-price-filter').addEventListener('click', function() {
        const minPrice = parseFloat(document.getElementById('min-price').value) || 0;
        const maxPrice = parseFloat(document.getElementById('max-price').value) || 2000;
        
        if (minPrice <= maxPrice) {
            currentFilters.minPrice = minPrice;
            currentFilters.maxPrice = maxPrice;
            applyFilters();
        } else {
            alert('Min price cannot be greater than max price');
        }
    });

    // Stock Filter
    document.querySelector('input[name="availability"]').addEventListener('change', function(e) {
        currentFilters.inStockOnly = e.target.checked;
        applyFilters();
    });

    // Sort
    document.getElementById('sort-select').addEventListener('change', function(e) {
        currentSort = e.target.value;
        sortProducts();
        displayProducts(filteredProducts);
    });

    // Clear Filters
    document.getElementById('clear-filters').addEventListener('click', function() {
        clearAllFilters();
    });

    // Modal
    setupModalListeners();
}

// Filter and Sort Functions
function applyFilters() {
    filteredProducts = products.filter(product => {
        const categoryMatch = currentFilters.category === 'all' || product.category === currentFilters.category;
        const priceMatch = product.price >= currentFilters.minPrice && product.price <= currentFilters.maxPrice;
        const stockMatch = !currentFilters.inStockOnly || product.inStock;
        
        return categoryMatch && priceMatch && stockMatch;
    });

    sortProducts();
    displayProducts(filteredProducts);
    updateFilterDisplay();
}

function sortProducts() {
    switch(currentSort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'default':
        default:
            filteredProducts.sort((a, b) => a.id - b.id);
    }
}

function clearAllFilters() {
    currentFilters = {
        category: 'all',
        minPrice: 0,
        maxPrice: 2000,
        inStockOnly: false
    };
    currentSort = 'default';
    
    document.querySelectorAll('input[name="category"]').forEach(radio => {
        if (radio.value === 'all') radio.checked = true;
    });
    document.getElementById('min-price').value = 0;
    document.getElementById('max-price').value = 2000;
    document.querySelector('input[name="availability"]').checked = false;
    document.getElementById('sort-select').value = 'default';
    
    filteredProducts = [...products];
    sortProducts();
    displayProducts(filteredProducts);
    updateFilterDisplay();
}

// Display Functions
function displayProducts(productsToDisplay) {
    const grid = document.getElementById('products-grid');
    const noProducts = document.getElementById('no-products');
    
    if (productsToDisplay.length === 0) {
        grid.style.display = 'none';
        noProducts.style.display = 'block';
        return;
    }
    
    grid.style.display = 'grid';
    noProducts.style.display = 'none';
    grid.innerHTML = '';
    
    productsToDisplay.forEach(product => {
        const productCard = createProductCard(product);
        grid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    if (!product.inStock) card.classList.add('out-of-stock');
    
    const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${discountPercent > 0 ? `<span class="discount-badge">${discountPercent}% OFF</span>` : ''}
            ${!product.inStock ? '<div class="out-of-stock-overlay">Out of Stock</div>' : ''}
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p class="category-label">${product.category}</p>
            <div class="rating">
                <span class="stars">${generateStars(product.rating)}</span>
                <span class="review-count">(${product.reviews})</span>
            </div>
            <div class="price-section">
                <span class="price">$${product.price.toFixed(2)}</span>
                ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
            </div>
            <button class="btn-primary view-details" data-id="${product.id}" ${!product.inStock ? 'disabled' : ''}>
                ${product.inStock ? 'View Details' : 'Unavailable'}
            </button>
        </div>
    `;
    
    const viewBtn = card.querySelector('.view-details');
    if (product.inStock) {
        viewBtn.addEventListener('click', () => openProductModal(product));
    }
    
    return card;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalf) stars += '☆';
    stars += '☆'.repeat(5 - Math.ceil(rating));
    return stars;
}

function updateFilterDisplay() {
    const display = document.getElementById('filter-display');
    const clearBtn = document.getElementById('clear-filters');
    let filterText = '';
    
    if (currentFilters.category !== 'all') {
        filterText += `Category: ${currentFilters.category.charAt(0).toUpperCase() + currentFilters.category.slice(1)} | `;
    }
    
    if (currentFilters.minPrice > 0 || currentFilters.maxPrice < 2000) {
        filterText += `Price: $${currentFilters.minPrice} - $${currentFilters.maxPrice} | `;
    }
    
    if (currentFilters.inStockOnly) {
        filterText += 'In Stock Only | ';
    }
    
    filterText = filterText.slice(0, -3);
    display.textContent = filterText || 'No active filters';
    clearBtn.style.display = filterText ? 'inline-block' : 'none';
}

// Modal Functions
function setupModalListeners() {
    const modal = document.getElementById('product-modal');
    const closeBtn = document.querySelector('.close-btn');
    const closeModal = document.querySelector('.close-modal');
    const addToCartBtn = document.getElementById('modal-add-to-cart');
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');
    const qtyInput = document.getElementById('modal-quantity');
    
    closeBtn.addEventListener('click', () => modal.style.display = 'none');
    closeModal.addEventListener('click', () => modal.style.display = 'none');
    
    // Quantity controls
    if (qtyMinus) {
        qtyMinus.addEventListener('click', () => {
            if (parseInt(qtyInput.value) > 1) {
                qtyInput.value = parseInt(qtyInput.value) - 1;
            }
        });
    }
    
    if (qtyPlus) {
        qtyPlus.addEventListener('click', () => {
            if (parseInt(qtyInput.value) < 10) {
                qtyInput.value = parseInt(qtyInput.value) + 1;
            }
        });
    }
    
    // Add to cart button
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            const product = products.find(p => p.id === productId);
            const quantity = parseInt(document.getElementById('modal-quantity').value) || 1;
            
            if (product) {
                cart.add(product, quantity);
                alert(`Added ${quantity} x ${product.name} to cart!`);
                qtyInput.value = 1;
                modal.style.display = 'none';
            }
        });
    }
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function openProductModal(product) {
    const modal = document.getElementById('product-modal');
    
    document.getElementById('modal-product-image').src = product.image;
    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-category').textContent = `Category: ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}`;
    document.getElementById('modal-product-rating').textContent = `${generateStars(product.rating)} ${product.rating}`;
    document.getElementById('modal-product-reviews').textContent = `(${product.reviews} reviews)`;
    document.getElementById('modal-product-description').textContent = product.description;
    document.getElementById('modal-product-price').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modal-product-stock').textContent = product.inStock ? '✓ In Stock' : '✗ Out of Stock';
    document.getElementById('modal-quantity').value = 1;
    
    const specsContainer = document.getElementById('modal-product-specs');
    specsContainer.innerHTML = '<h4>Specifications:</h4><ul>';
    for (const [key, value] of Object.entries(product.specs)) {
        specsContainer.innerHTML += `<li><strong>${key}:</strong> ${value}</li>`;
    }
    specsContainer.innerHTML += '</ul>';
    
    // Set product ID on add to cart button for reference
    const addBtn = document.getElementById('modal-add-to-cart');
    addBtn.dataset.productId = product.id;
    
    if (!product.inStock) {
        addBtn.disabled = true;
        addBtn.textContent = 'Out of Stock';
    } else {
        addBtn.disabled = false;
        addBtn.textContent = 'Add to Cart';
    }
    
    modal.style.display = 'block';
}
