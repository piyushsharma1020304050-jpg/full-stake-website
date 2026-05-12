const API_URL = 'http://localhost:5000/api';
const STORAGE_USER_KEY = 'balvoraUserId';

const userId = getOrCreateUserId();

function getOrCreateUserId() {
    let id = localStorage.getItem(STORAGE_USER_KEY);
    if (!id) {
        id = `user-${Date.now()}`;
        localStorage.setItem(STORAGE_USER_KEY, id);
    }
    return id;
}

async function initOrders() {
    const ordersList = document.getElementById('orders-list');
    if (!ordersList) return;

    try {
        const response = await fetch(`${API_URL}/orders/${userId}`);
        const orders = await response.json();
        renderOrders(orders);
    } catch (error) {
        console.error('Error fetching orders:', error);
        ordersList.innerHTML = '<p class="empty-cart">Unable to load orders right now. Please try again later.</p>';
    }
}

function renderOrders(orders) {
    const ordersList = document.getElementById('orders-list');
    if (!ordersList) return;

    if (!orders || orders.length === 0) {
        ordersList.innerHTML = `
            <div class="order-card">
                <h3>No orders yet</h3>
                <p>You have not placed any orders yet. Start shopping from the home page.</p>
                <a class="button-link" href="index.html">Browse Products</a>
            </div>
        `;
        return;
    }

    ordersList.innerHTML = orders
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .map(order => {
            const deliveryDate = new Date(order.deliveryDate).toLocaleDateString('en-IN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            const address = order.shippingAddress;
            const addressText = `${address.address}, ${address.city}, ${address.state} - ${address.postal}`;

            return `
                <div class="order-card">
                    <div class="order-header">
                        <div>
                            <h3>Order #${order.orderId.slice(0, 8)}</h3>
                            <p><strong>Placed:</strong> ${new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                            <p class="order-status">Status: ${order.status}</p>
                        </div>
                        <div class="order-total">
                            <p><strong>Total:</strong> ₹${order.totalAmount}</p>
                            <p><strong>Delivery by:</strong> ${deliveryDate}</p>
                        </div>
                    </div>
                    <div class="order-meta">
                        <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
                        <p><strong>Shipping Address:</strong> ${addressText}</p>
                        <p><strong>Contact:</strong> ${order.shippingAddress.phone}</p>
                    </div>
                    ${order.items.map(item => `
                        <div class="order-item">
                            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                            <div>
                                <h4>${item.name}</h4>
                                <p class="order-item-description">${item.description}</p>
                                <p>Qty: ${item.quantity}</p>
                            </div>
                            <div class="cart-item-price">₹${item.quantity * item.price}</div>
                        </div>
                    `).join('')}
                </div>
            `;
        })
        .join('');
}

window.addEventListener('load', initOrders);
