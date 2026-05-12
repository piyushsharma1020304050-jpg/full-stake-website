const API_URL = 'http://localhost:5000/api';
const STORAGE_USER_KEY = 'balvoraUserId';
const STORAGE_CART_KEY = 'balvoraCart';

const INITIAL_PRODUCTS = [
  {
    id: '1',
    name: 'Luxe Gold Face Serum',
    category: 'Serums',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    description: 'Premium anti-aging gold serum with 24K gold particles for radiant skin',
    rating: 4.8,
    reviews: 245
  },
  {
    id: '2',
    name: 'Diamond Glow Moisturizer',
    category: 'Moisturizers',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1556229174-8d86f6cd81b3?w=500&h=500&fit=crop',
    description: 'Luxurious diamond-infused moisturizer for luminous complexion',
    rating: 4.9,
    reviews: 312
  },
  {
    id: '13',
    name: 'Midnight Recovery Face Oil',
    category: 'Serums',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop',
    description: 'Overnight repairing oil with botanical extracts for glowing morning skin',
    rating: 4.9,
    reviews: 124
  },
  {
    id: '16',
    name: 'Royal Jasmine Perfume',
    category: 'Fragrance',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=500&fit=crop',
    description: 'Exquisite jasmine-infused fragrance with hints of sandalwood and musk',
    rating: 4.9,
    reviews: 312
  }
];

const userId = getOrCreateUserId();
let products = [...INITIAL_PRODUCTS];
let cart = loadCart();

function getOrCreateUserId() {
    let id = localStorage.getItem(STORAGE_USER_KEY);
    if (!id) {
        id = `user-${Date.now()}`;
        localStorage.setItem(STORAGE_USER_KEY, id);
    }
    return id;
}

function loadCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_CART_KEY)) || [];
    } catch (error) {
        return [];
    }
}

function saveCart() {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
}

async function init() {
    renderProducts(); // Render initial products immediately
    await loadProducts();
    updateCartCount();
}

async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        if (response.ok) {
            const serverProducts = await response.json();
            if (serverProducts && serverProducts.length > 0) {
                products = serverProducts;
                renderProducts();
            }
        }
    } catch (error) {
        console.warn('Backend offline, using initial products');
        renderProducts();
    }
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <div class="product-card" onclick="showDetail('${product.id}')">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-footer">
                    <div class="product-price">₹${product.price}</div>
                    <div class="product-rating">⭐ ${product.rating} (${product.reviews})</div>
                </div>
                <button class="btn" onclick="event.stopPropagation(); addToCart('${product.id}')">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function showDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const detail = document.getElementById('product-detail');
    detail.innerHTML = `
        <div>
            <img src="${product.image}" alt="${product.name}" class="detail-image">
        </div>
        <div class="detail-info">
            <h2>${product.name}</h2>
            <div style="color: #666; line-height: 1.8;">
                <p><strong>Category:</strong> ${product.category}</p>
                <p style="margin-top: 1rem;">${product.description}</p>
            </div>
            <div class="detail-price">₹${product.price}</div>
            <div class="product-rating" style="font-size: 1rem;">⭐ ${product.rating} Rating (${product.reviews} reviews)</div>
            <div class="quantity-selector">
                <button onclick="changeQuantity(-1)" style="width: 40px; height: 40px; border: 1px solid var(--primary); background: white; cursor: pointer; border-radius: 50%; font-weight: bold;">−</button>
                <input type="number" id="quantity" value="1" min="1" style="width: 60px; text-align: center; border: 1px solid var(--primary); padding: 0.5rem; border-radius: 4px; font-size: 1.1rem; margin: 0 1rem;">
                <button onclick="changeQuantity(1)" style="width: 40px; height: 40px; border: 1px solid var(--primary); background: white; cursor: pointer; border-radius: 50%; font-weight: bold;">+</button>
            </div>
            <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                <button class="btn" style="flex: 1;" onclick="addToCartFromDetail('${product.id}')">
                    Add to Cart
                </button>
                <button class="btn" style="flex: 1; background: var(--accent);" onclick="buyNow('${product.id}')">
                    Buy Now
                </button>
            </div>
        </div>
    `;

    document.getElementById('detail-modal').classList.add('active');
}

function changeQuantity(change) {
    const input = document.getElementById('quantity');
    if (!input) return;

    const newValue = parseInt(input.value, 10) + change;
    if (newValue > 0) input.value = newValue;
}

function addToCartFromDetail(productId) {
    const quantity = parseInt(document.getElementById('quantity').value, 10) || 1;
    for (let i = 0; i < quantity; i++) {
        addToCart(productId);
    }
    closeDetail();
    showCart();
}

function buyNow(productId) {
    const quantity = parseInt(document.getElementById('quantity').value, 10) || 1;
    for (let i = 0; i < quantity; i++) {
        addToCart(productId);
    }
    closeDetail();
    startCheckout();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countElement = document.getElementById('cart-count');
    if (countElement) countElement.textContent = count;
}

function showCart() {
    const modal = document.getElementById('cart-modal');
    const itemsDiv = document.getElementById('cart-items');
    const emptyDiv = document.getElementById('cart-empty');
    const summaryDiv = document.getElementById('cart-summary');

    if (!itemsDiv || !emptyDiv || !summaryDiv || !modal) return;

    if (cart.length === 0) {
        itemsDiv.style.display = 'none';
        emptyDiv.style.display = 'block';
        summaryDiv.style.display = 'none';
    } else {
        itemsDiv.style.display = 'block';
        emptyDiv.style.display = 'none';
        summaryDiv.style.display = 'block';

        itemsDiv.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p style="color: #999; font-size: 0.9rem;">Qty: ${item.quantity}</p>
                </div>
                <div class="cart-item-price">₹${item.price * item.quantity}</div>
                <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
            </div>
        `).join('');

        updateCartSummary();
    }

    modal.classList.add('active');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    if (cart.length === 0) {
        document.getElementById('cart-items').style.display = 'none';
        document.getElementById('cart-empty').style.display = 'block';
        document.getElementById('cart-summary').style.display = 'none';
    } else {
        showCart();
    }
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total-price');
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutTotal = document.getElementById('checkout-total');

    if (subtotalElement) subtotalElement.textContent = `₹${subtotal}`;
    if (totalElement) totalElement.textContent = `₹${subtotal}`;
    if (checkoutSubtotal) checkoutSubtotal.textContent = `₹${subtotal}`;
    if (checkoutTotal) checkoutTotal.textContent = `₹${subtotal}`;
}

function startCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    closeCart();
    updateCartSummary();
    document.getElementById('checkout-modal').classList.add('active');
}

async function placeOrder() {
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const postal = document.getElementById('postal').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const state = document.getElementById('state').value;

    if (!fullname || !email || !phone || !postal || !address || !city || !state) {
        alert('Please fill all address fields');
        return;
    }

    const shippingAddress = { fullname, email, phone, postal, address, city, state };

    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId,
                items: cart,
                shippingAddress,
                paymentMethod: 'Cash on Delivery'
            })
        });

        const data = await response.json();
        showConfirmation(data.order);
    } catch (error) {
        console.error('Error placing order:', error);
        alert('Error placing order. Please try again.');
    }
}

function showConfirmation(order) {
    if (!order) return;

    const deliveryDate = new Date(order.deliveryDate).toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    document.getElementById('confirmation-order-id').textContent = order.orderId;
    document.getElementById('confirmation-amount').textContent = `₹${order.totalAmount}`;
    document.getElementById('confirmation-delivery').textContent = deliveryDate;

    closeCheckout();
    document.getElementById('confirmation-modal').classList.add('active');

    cart = [];
    saveCart();
    updateCartCount();
}

function completeOrder() {
    document.getElementById('confirmation-modal').classList.remove('active');
}

function closeCart() {
    document.getElementById('cart-modal').classList.remove('active');
}

function closeDetail() {
    document.getElementById('detail-modal').classList.remove('active');
}

function closeCheckout() {
    document.getElementById('checkout-modal').classList.remove('active');
}

window.onclick = function (event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) modal.classList.remove('active');
    });
};

window.addEventListener('load', init);
