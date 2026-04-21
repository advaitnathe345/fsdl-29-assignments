// Product Data
const products = [
    {
        id: 1,
        title: "Classic Beige Overcoat",
        price: 189.99,
        category: "men",
        image: "images/men.png"
    },
    {
        id: 2,
        title: "Elegant Silk Blouse",
        price: 89.99,
        category: "women",
        image: "images/women.png"
    },
    {
        id: 3,
        title: "Minimalist Leather Watch",
        price: 249.99,
        category: "accessories",
        image: "images/accessory.png"
    },
    {
        id: 4,
        title: "Urban Trench Coat",
        price: 210.00,
        category: "men",
        image: "images/men.png"
    },
    {
        id: 5,
        title: "Pleated Midi Skirt",
        price: 110.00,
        category: "women",
        image: "images/women.png"
    },
    {
        id: 6,
        title: "Classic Aviator Sunglasses",
        price: 145.00,
        category: "accessories",
        image: "images/accessory.png"
    },
    {
        id: 7,
        title: "Tailored Wool Trousers",
        price: 130.00,
        category: "men",
        image: "images/men.png"
    },
    {
        id: 8,
        title: "Cashmere Turtleneck",
        price: 155.00,
        category: "women",
        image: "images/women.png"
    }
];

// State
let cartCount = 0;

// DOM Elements
const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartCountElement = document.getElementById('cart-count');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupFilters();
    setupNavbarScroll();
});

// Render Products
function renderProducts(productsToRender) {
    productGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productGrid.innerHTML = '<div class="col-12 text-center py-5"><p class="text-muted">No products found in this category.</p></div>';
        return;
    }

    productsToRender.forEach((product, index) => {
        // Staggered animation delay
        const delay = index * 0.1;
        
        const col = document.createElement('div');
        col.className = 'col-sm-6 col-lg-3 fade-in';
        col.style.animationDelay = `${delay}s`;
        
        col.innerHTML = `
            <div class="product-card h-100">
                <div class="product-img-wrapper">
                    <img src="${product.image}" alt="${product.title}" class="product-img">
                    <div class="product-action">
                        <button class="btn-add-cart" onclick="addToCart(${product.id})">
                            <i class="bi bi-cart-plus me-2"></i> Add to Cart
                        </button>
                    </div>
                </div>
                <div class="product-details">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                </div>
            </div>
        `;
        
        productGrid.appendChild(col);
    });
}

// Filter Logic
function setupFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            e.target.classList.add('active');
            
            const filterValue = e.target.getAttribute('data-filter');
            
            if (filterValue === 'all') {
                renderProducts(products);
            } else {
                const filteredProducts = products.filter(p => p.category === filterValue);
                renderProducts(filteredProducts);
            }
        });
    });
}

// Add to Cart
window.addToCart = function(productId) {
    cartCount++;
    cartCountElement.textContent = cartCount;
    
    // Optional: Add a simple pulse animation to the cart icon
    const cartIcon = cartCountElement.parentElement;
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 200);
    
    // Could add toast notification here
};

// Navbar Scroll Effect
function setupNavbarScroll() {
    const navbar = document.querySelector('.custom-nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
            navbar.style.padding = '0.5rem 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '1rem 0';
        }
    });
}
