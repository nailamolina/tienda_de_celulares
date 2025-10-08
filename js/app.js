// Variables globales
let cart = [];
let filteredProducts = [...products];

// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Cargar productos
    loadProducts(products);

    // Event Listeners
    setupEventListeners();
});

// Cargar productos en la página
function loadProducts(productsArray) {
    const productsContainer = document.getElementById('products-container');
    productsContainer.innerHTML = '';

    if (productsArray.length === 0) {
        productsContainer.innerHTML = '<p class="no-results">No se encontraron productos que coincidan con tu búsqueda.</p>';
        return;
    }

    productsArray.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">$${product.price}</p>
                <button class="btn view-details" data-id="${product.id}">Ver Detalles</button>
                <button class="btn add-to-cart" data-id="${product.id}">Añadir al Carrito</button>
            </div>
        `;
        
        productsContainer.appendChild(productCard);
    });

    // Añadir event listeners a los botones
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });

    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Configurar Event Listeners
function setupEventListeners() {
    // Búsqueda
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    searchBtn.addEventListener('click', function() {
        filterProducts();
    });

    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            filterProducts();
        }
    });

    // Filtros
    const brandFilter = document.getElementById('brand-filter');
    const priceFilter = document.getElementById('price-filter');

    brandFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('change', filterProducts);

    // Carrito
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCartBtn = cartModal.querySelector('.close');

    cartBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openCartModal();
    });

    closeCartBtn.addEventListener('click', function() {
        cartModal.style.display = 'none';
    });

    // Cerrar modales al hacer clic fuera
    window.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
        
        const productModal = document.getElementById('product-modal');
        if (e.target === productModal) {
            productModal.style.display = 'none';
        }
    });

    // Checkout
    const checkoutBtn = document.getElementById('checkout-btn');
    checkoutBtn.addEventListener('click', function() {
        if (cart.length > 0) {
            alert('¡Gracias por tu compra! Serás redirigido a la página de pago.');
            // Aquí iría la redirección a la página de checkout
        } else {
            alert('Tu carrito está vacío. Añade productos antes de proceder al pago.');
        }
    });

    // Formulario de contacto
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        alert(`Gracias ${name} por tu mensaje. Te contactaremos pronto.`);
        contactForm.reset();
    });

    // Formulario de suscripción
    const subscribeForm = document.getElementById('subscribe-form');
    subscribeForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('¡Gracias por suscribirte a nuestro boletín!');
        subscribeForm.reset();
    });
}

// Filtrar productos
function filterProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const selectedBrand = document.getElementById('brand-filter').value;
    const selectedPrice = document.getElementById('price-filter').value;

    filteredProducts = products.filter(product => {
        // Filtro por término de búsqueda
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                             product.brand.toLowerCase().includes(searchTerm) ||
                             product.description.toLowerCase().includes(searchTerm);
        
        // Filtro por marca
        const matchesBrand = selectedBrand === '' || product.brand === selectedBrand;
        
        // Filtro por precio
        let matchesPrice = true;
        if (selectedPrice === 'low') {
            matchesPrice = product.price < 300;
        } else if (selectedPrice === 'medium') {
            matchesPrice = product.price >= 300 && product.price <= 700;
        } else if (selectedPrice === 'high') {
            matchesPrice = product.price > 700;
        }
        
        return matchesSearch && matchesBrand && matchesPrice;
    });
    
    loadProducts(filteredProducts);
}

// Abrir modal de producto
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    const productModal = document.getElementById('product-modal');
    const productDetails = document.getElementById('product-details');
    
    productDetails.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info-details">
            <h2>${product.name}</h2>
            <p class="price">$${product.price}</p>
            <p>${product.description}</p>
            
            <div class="product-specs">
                <h3>Especificaciones</h3>
                <ul class="specs-list">
                    <li><i class="fas fa-mobile-alt"></i> <strong>Pantalla:</strong> ${product.specs.screen}</li>
                    <li><i class="fas fa-microchip"></i> <strong>Procesador:</strong> ${product.specs.processor}</li>
                    <li><i class="fas fa-memory"></i> <strong>RAM:</strong> ${product.specs.ram}</li>
                    <li><i class="fas fa-hdd"></i> <strong>Almacenamiento:</strong> ${product.specs.storage}</li>
                    <li><i class="fas fa-camera"></i> <strong>Cámara:</strong> ${product.specs.camera}</li>
                    <li><i class="fas fa-battery-full"></i> <strong>Batería:</strong> ${product.specs.battery}</li>
                    <li><i class="fab fa-android"></i> <strong>Sistema Operativo:</strong> ${product.specs.os}</li>
                </ul>
            </div>
            
            <div class="product-actions">
                <button class="btn add-to-cart" data-id="${product.id}">Añadir al Carrito</button>
                <button class="btn close-modal">Cerrar</button>
            </div>
        </div>
    `;
    
    productModal.style.display = 'block';
    
    // Event listeners para los botones del modal
    productDetails.querySelector('.add-to-cart').addEventListener('click', function() {
        addToCart(productId);
    });
    
    productDetails.querySelector('.close-modal').addEventListener('click', function() {
        productModal.style.display = 'none';
    });
    
    productModal.querySelector('.close').addEventListener('click', function() {
        productModal.style.display = 'none';
    });
}

// Añadir producto al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    // Verificar si el producto ya está en el carrito
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // Actualizar contador del carrito
    updateCartCount();
    
    // Mostrar mensaje de confirmación
    showNotification(`${product.name} añadido al carrito`);
}

// Actualizar contador del carrito
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Mostrar notificación
function showNotification(message) {
    // Verificar si ya existe una notificación
    let notification = document.querySelector('.notification');
    
    if (notification) {
        notification.remove();
    }
    
    notification = document.createElement('div');
    notification.classList.add('notification');
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Mostrar la notificación
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Ocultar la notificación después de 3 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Abrir modal del carrito
function openCartModal() {
    const cartModal = document.getElementById('cart-modal');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    // Limpiar contenido anterior
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Tu carrito está vacío</p>';
        cartTotal.textContent = '$0';
    } else {
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>$${item.price} x ${item.quantity}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="decrease-quantity" data-id="${item.id}"><i class="fas fa-minus"></i></button>
                    <span class="item-quantity">${item.quantity}</span>
                    <button class="increase-quantity" data-id="${item.id}"><i class="fas fa-plus"></i></button>
                    <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        cartTotal.textContent = `$${total}`;
        
        // Event listeners para los botones del carrito
        document.querySelectorAll('.decrease-quantity').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                decreaseQuantity(productId);
            });
        });
        
        document.querySelectorAll('.increase-quantity').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                increaseQuantity(productId);
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                removeFromCart(productId);
            });
        });
    }
    
    cartModal.style.display = 'block';
}

// Aumentar cantidad de un producto en el carrito
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    item.quantity++;
    updateCartCount();
    openCartModal(); // Actualizar el modal del carrito
}

// Disminuir cantidad de un producto en el carrito
function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    
    if (item.quantity > 1) {
        item.quantity--;
    } else {
        removeFromCart(productId);
    }
    
    updateCartCount();
    openCartModal(); // Actualizar el modal del carrito
}

// Eliminar producto del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    openCartModal(); // Actualizar el modal del carrito
}

// Añadir estilos para la notificación
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #3498db;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
        transform: translateY(100px);
        opacity: 0;
        transition: transform 0.3s, opacity 0.3s;
        z-index: 1000;
    }
    
    .notification.show {
        transform: translateY(0);
        opacity: 1;
    }
    
    .no-results {
        text-align: center;
        font-size: 1.2rem;
        margin: 40px 0;
        color: #777;
    }
`;

document.head.appendChild(style);