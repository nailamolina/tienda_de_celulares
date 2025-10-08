// Variables globales
let cart = [];
let filteredProducts = [];
let currentSection = 'home';

// Cargar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar productos
    loadProducts();
    
    // Configurar eventos de navegación
    setupNavigation();
    
    // Configurar eventos del menú lateral
    setupSideMenu();
    
    // Configurar eventos de búsqueda y filtrado
    setupSearchAndFilter();
    
    // Configurar eventos del carrito
    setupCartEvents();
    
    // Configurar eventos de productos
    setupProductEvents();
});

// Cargar productos
function loadProducts() {
    // Cargar productos destacados en la página de inicio
    const featuredContainer = document.querySelector('.featured-products');
    const featuredProducts = products.slice(0, 4); // Primeros 4 productos como destacados
    
    featuredContainer.innerHTML = '';
    featuredProducts.forEach(product => {
        featuredContainer.innerHTML += `
            <div class="product-card" data-id="${product.id}">
                <img src="${product.image}" alt="${product.name}" class="product-img">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-brand">${product.brand}</p>
                    <p class="product-price">$${product.price.toLocaleString()}</p>
                </div>
            </div>
        `;
    });
    
    // Cargar todos los productos en la página de catálogo
    filteredProducts = [...products];
    displayCatalogProducts();
}

// Mostrar productos en el catálogo
function displayCatalogProducts() {
    const productsGrid = document.querySelector('.products-grid');
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>No se encontraron productos</p>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = '';
    filteredProducts.forEach(product => {
        productsGrid.innerHTML += `
            <div class="product-card" data-id="${product.id}">
                <img src="${product.image}" alt="${product.name}" class="product-img">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-brand">${product.brand}</p>
                    <p class="product-price">$${product.price.toLocaleString()}</p>
                </div>
            </div>
        `;
    });
}

// Configurar navegación
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetSection = item.getAttribute('data-section');
            
            // Actualizar navegación activa
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Mostrar sección correspondiente
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetSection) {
                    section.classList.add('active');
                    currentSection = targetSection;
                }
            });
        });
    });
    
    // Iniciar con la sección de inicio activa
    document.querySelector('.nav-item[data-section="home"]').classList.add('active');
    document.getElementById('home').classList.add('active');
}

// Configurar menú lateral
function setupSideMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const closeMenu = document.querySelector('.close-menu');
    const sideMenu = document.querySelector('.side-menu');
    const overlay = document.querySelector('.overlay');
    
    menuToggle.addEventListener('click', () => {
        sideMenu.classList.add('active');
        overlay.style.display = 'block';
    });
    
    closeMenu.addEventListener('click', () => {
        sideMenu.classList.remove('active');
        overlay.style.display = 'none';
    });
    
    overlay.addEventListener('click', () => {
        sideMenu.classList.remove('active');
        overlay.style.display = 'none';
    });
    
    // Eventos para los elementos del menú
    const menuItems = document.querySelectorAll('.menu-items li a');
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            sideMenu.classList.remove('active');
            overlay.style.display = 'none';
            
            // Si el elemento tiene un atributo data-section, cambiar a esa sección
            const targetSection = item.getAttribute('data-section');
            if (targetSection) {
                document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
                document.querySelector(`.nav-item[data-section="${targetSection}"]`).classList.add('active');
                
                document.querySelectorAll('.section').forEach(section => {
                    section.classList.remove('active');
                    if (section.id === targetSection) {
                        section.classList.add('active');
                        currentSection = targetSection;
                    }
                });
            }
        });
    });
}

// Configurar búsqueda y filtrado
function setupSearchAndFilter() {
    const searchInput = document.querySelector('.search-input');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            filteredProducts = [...products];
        } else {
            filteredProducts = products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) || 
                product.brand.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm)
            );
        }
        
        displayCatalogProducts();
    });
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Actualizar botón activo
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            if (filter === 'all') {
                filteredProducts = [...products];
            } else if (filter === 'price-asc') {
                filteredProducts = [...products].sort((a, b) => a.price - b.price);
            } else if (filter === 'price-desc') {
                filteredProducts = [...products].sort((a, b) => b.price - a.price);
            } else {
                filteredProducts = products.filter(product => product.brand.toLowerCase() === filter);
            }
            
            displayCatalogProducts();
        });
    });
}

// Configurar eventos del carrito
function setupCartEvents() {
    const cartIcon = document.querySelector('.cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeCartModal = cartModal.querySelector('.close-modal');
    const modalOverlay = document.querySelector('.modal-overlay');
    
    cartIcon.addEventListener('click', () => {
        updateCartModal();
        modalOverlay.style.display = 'flex';
        cartModal.style.display = 'block';
    });
    
    closeCartModal.addEventListener('click', () => {
        modalOverlay.style.display = 'none';
        cartModal.style.display = 'none';
    });
    
    // Evento para el botón de checkout
    const checkoutBtn = document.querySelector('.checkout-btn');
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            alert('¡Gracias por tu compra! Tu pedido ha sido procesado.');
            cart = [];
            updateCartCount();
            updateCartModal();
            modalOverlay.style.display = 'none';
            cartModal.style.display = 'none';
        }
    });
}

// Actualizar modal del carrito
function updateCartModal() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total-value');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Tu carrito está vacío</p>
            </div>
        `;
        cartTotal.textContent = '$0';
        return;
    }
    
    let total = 0;
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartItemsContainer.innerHTML += `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-price">$${item.price.toLocaleString()}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn decrease-quantity">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn increase-quantity">+</button>
                        <button class="remove-item"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartTotal.textContent = `$${total.toLocaleString()}`;
    
    // Configurar eventos para los botones de cantidad
    setupQuantityButtons();
}

// Configurar botones de cantidad
function setupQuantityButtons() {
    const decreaseButtons = document.querySelectorAll('.decrease-quantity');
    const increaseButtons = document.querySelectorAll('.increase-quantity');
    const removeButtons = document.querySelectorAll('.remove-item');
    
    decreaseButtons.forEach(button => {
        button.addEventListener('click', () => {
            const cartItem = button.closest('.cart-item');
            const productId = parseInt(cartItem.getAttribute('data-id'));
            decreaseQuantity(productId);
        });
    });
    
    increaseButtons.forEach(button => {
        button.addEventListener('click', () => {
            const cartItem = button.closest('.cart-item');
            const productId = parseInt(cartItem.getAttribute('data-id'));
            increaseQuantity(productId);
        });
    });
    
    removeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const cartItem = button.closest('.cart-item');
            const productId = parseInt(cartItem.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Configurar eventos de productos
function setupProductEvents() {
    // Delegación de eventos para las tarjetas de productos
    document.addEventListener('click', (e) => {
        const productCard = e.target.closest('.product-card');
        if (productCard) {
            const productId = parseInt(productCard.getAttribute('data-id'));
            openProductModal(productId);
        }
    });
    
    // Configurar cierre del modal de producto
    const productModal = document.getElementById('product-modal');
    const closeProductModal = productModal.querySelector('.close-modal');
    const modalOverlay = document.querySelector('.modal-overlay');
    
    closeProductModal.addEventListener('click', () => {
        modalOverlay.style.display = 'none';
        productModal.style.display = 'none';
    });
    
    // Configurar botón de añadir al carrito en el modal de producto
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    addToCartBtn.addEventListener('click', () => {
        const productId = parseInt(addToCartBtn.getAttribute('data-id'));
        addToCart(productId);
        modalOverlay.style.display = 'none';
        productModal.style.display = 'none';
    });
}

// Abrir modal de producto
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const productModal = document.getElementById('product-modal');
    const modalOverlay = document.querySelector('.modal-overlay');
    
    // Actualizar contenido del modal
    productModal.querySelector('.modal-title').textContent = product.name;
    
    const modalBody = productModal.querySelector('.modal-body');
    modalBody.innerHTML = `
        <div class="product-detail">
            <img src="${product.image}" alt="${product.name}" class="product-detail-img">
            <div class="product-detail-info">
                <h3>${product.name}</h3>
                <p class="product-detail-brand">${product.brand}</p>
                <p class="product-detail-price">$${product.price.toLocaleString()}</p>
                <p class="product-detail-desc">${product.description}</p>
                
                <div class="product-specs">
                    <h4 class="spec-title">Especificaciones</h4>
                    <ul class="spec-list">
                        ${product.specs.map(spec => `<li>${spec}</li>`).join('')}
                    </ul>
                </div>
                
                <button class="add-to-cart-btn" data-id="${product.id}">Añadir al Carrito</button>
            </div>
        </div>
    `;
    
    // Mostrar modal
    modalOverlay.style.display = 'flex';
    productModal.style.display = 'block';
}

// Añadir producto al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCartCount();
    showNotification('Producto añadido al carrito');
}

// Aumentar cantidad de un producto en el carrito
function increaseQuantity(productId) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += 1;
        updateCartCount();
        updateCartModal();
    }
}

// Disminuir cantidad de un producto en el carrito
function decreaseQuantity(productId) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity -= 1;
        
        if (cartItem.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartCount();
            updateCartModal();
        }
    }
}

// Eliminar producto del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    updateCartModal();
    showNotification('Producto eliminado del carrito');
}

// Actualizar contador del carrito
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    cartCount.textContent = totalItems;
    
    if (totalItems === 0) {
        cartCount.style.display = 'none';
    } else {
        cartCount.style.display = 'flex';
    }
}

// Mostrar notificación
function showNotification(message) {
    const notification = document.querySelector('.notification');
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Eventos para categorías en la página de inicio
document.addEventListener('DOMContentLoaded', () => {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            // Cambiar a la sección de catálogo
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            document.querySelector('.nav-item[data-section="catalog"]').classList.add('active');
            
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
                if (section.id === 'catalog') {
                    section.classList.add('active');
                    currentSection = 'catalog';
                }
            });
            
            // Aplicar filtro según la categoría
            const categoryFilter = card.getAttribute('data-filter');
            if (categoryFilter) {
                document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                const targetBtn = document.querySelector(`.filter-btn[data-filter="${categoryFilter}"]`);
                if (targetBtn) {
                    targetBtn.click();
                } else {
                    document.querySelector('.filter-btn[data-filter="all"]').click();
                }
            }
        });
    });
});