const API_URL = 'http://localhost:5000/api';
let allOrders = []; // Global state for orders

async function initAdmin() {
    const ordersList = document.getElementById('orders-list');
    if (!ordersList) return;

    try {
        const response = await fetch(`${API_URL}/admin/orders`);
        if (!response.ok) {
            throw new Error('Failed to fetch orders');
        }
        allOrders = await response.json();
        renderAdminOrders(allOrders);
    } catch (error) {
        console.error('Error fetching orders:', error);
        ordersList.innerHTML = '<p class="empty-cart">Unable to load orders. Please try again later.</p>';
    }
}

function renderAdminOrders(orders) {
    const ordersList = document.getElementById('orders-list');
    if (!ordersList) return;

    if (!orders || orders.length === 0) {
        ordersList.innerHTML = `
            <div class="order-card">
                <h3>No Orders Yet</h3>
                <p>No customer orders have been placed yet.</p>
            </div>
        `;
        return;
    }

    ordersList.innerHTML = orders
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .map((order, idx) => {
            const deliveryDate = new Date(order.deliveryDate).toLocaleDateString('en-IN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            const createdDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });

            const address = order.shippingAddress;
            const addressText = `${address.address}, ${address.city}, ${address.state} - ${address.postal}`;

            return `
                <div class="order-card" style="border-left: 5px solid var(--gold);">
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
                        <div>
                            <p style="color: #999; font-size: 0.9rem;">Order ID</p>
                            <h4 style="color: var(--primary); font-size: 1.1rem;">${order.orderId.slice(0, 12)}</h4>
                        </div>
                        <div>
                            <p style="color: #999; font-size: 0.9rem;">Customer Name</p>
                            <h4 style="color: var(--primary); font-size: 1.1rem;">${address.fullname}</h4>
                        </div>
                        <div>
                            <p style="color: #999; font-size: 0.9rem;">Status</p>
                            <div style="display: flex; align-items: center; gap: 15px;">
                                <p style="color: var(--gold); font-weight: 700; font-size: 1rem; margin: 0;">${order.status.toUpperCase()}</p>
                                <button class="complete-btn" onclick="completeOrder('${order.orderId}')">
                                    ✅ Complete
                                </button>
                            </div>
                        </div>
                    </div>

                    <div style="background: #f8f7f4; padding: 1.5rem; border-radius: 10px; margin-bottom: 1.5rem;">
                        <h4 style="color: var(--primary); margin-bottom: 1rem;">📍 Shipping Address</h4>
                        <p style="margin: 0.5rem 0; color: #333;"><strong>${address.fullname}</strong></p>
                        <p style="margin: 0.5rem 0; color: #666;">${address.address}</p>
                        <p style="margin: 0.5rem 0; color: #666;">${address.city}, ${address.state} - ${address.postal}</p>
                        <p style="margin: 0.5rem 0; color: #666;"><strong>Phone:</strong> ${address.phone}</p>
                        <p style="margin: 0.5rem 0; color: #666;"><strong>Email:</strong> ${address.email}</p>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">
                        <div style="background: #f0f0f0; padding: 1rem; border-radius: 8px;">
                            <p style="color: #999; font-size: 0.85rem; margin: 0;">Order Date</p>
                            <p style="color: var(--primary); font-weight: 700; margin: 0.5rem 0 0 0;">${createdDate}</p>
                        </div>
                        <div style="background: #f0f0f0; padding: 1rem; border-radius: 8px;">
                            <p style="color: #999; font-size: 0.85rem; margin: 0;">Delivery Date</p>
                            <p style="color: var(--primary); font-weight: 700; margin: 0.5rem 0 0 0;">${deliveryDate}</p>
                        </div>
                        <div style="background: #f0f0f0; padding: 1rem; border-radius: 8px;">
                            <p style="color: #999; font-size: 0.85rem; margin: 0;">Payment Method</p>
                            <p style="color: var(--primary); font-weight: 700; margin: 0.5rem 0 0 0;">${order.paymentMethod}</p>
                        </div>
                        <div style="background: #f0f0f0; padding: 1rem; border-radius: 8px;">
                            <p style="color: #999; font-size: 0.85rem; margin: 0;">Total Amount</p>
                            <p style="color: var(--gold); font-weight: 700; margin: 0.5rem 0 0 0;">₹${order.totalAmount}</p>
                        </div>
                    </div>

                    <div>
                        <h4 style="color: var(--primary); margin-bottom: 1rem;">📦 Products Ordered</h4>
                        <div style="background: #f8f7f4; padding: 1rem; border-radius: 10px;">
                            ${order.items.map(item => `
                                <div style="display: grid; grid-template-columns: 100px 1fr 150px; gap: 1rem; align-items: center; padding: 0.75rem 0; border-bottom: 1px solid #ddd;">
                                    <img src="${item.image}" alt="${item.name}" style="width: 100px; height: 80px; border-radius: 8px; object-fit: cover;">
                                    <div>
                                        <p style="font-weight: 600; color: var(--primary); margin: 0;">${item.name}</p>
                                        <p style="color: #666; font-size: 0.9rem; margin: 0.3rem 0 0 0;">${item.description}</p>
                                        <p style="color: #999; font-size: 0.85rem; margin: 0.3rem 0 0 0;">Qty: ${item.quantity}</p>
                                    </div>
                                    <div>
                                        <p style="color: var(--gold); font-weight: 700; margin: 0; text-align: right;">₹${item.price}</p>
                                        <p style="color: #666; font-size: 0.9rem; margin: 0.3rem 0 0 0; text-align: right;">Subtotal: ₹${item.quantity * item.price}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        })
        .join('');
}

function searchOrders() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const orderCards = document.querySelectorAll('.order-card');
    
    orderCards.forEach(card => {
        const text = card.innerText.toLowerCase();
        if (text.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

async function completeOrder(orderId) {
    if (!confirm('Are you sure this order is completed? It will be removed from the dashboard.')) return;

    try {
        const response = await fetch(`${API_URL}/orders/${orderId}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            allOrders = allOrders.filter(o => o.orderId !== orderId);
            renderAdminOrders(allOrders);
            alert('✅ Order marked as completed and removed.');
        } else {
            alert('❌ Failed to remove order.');
        }
    } catch (error) {
        console.error('Error completing order:', error);
        alert('⚠️ Error connecting to server.');
    }
}

async function addProduct() {
    const name = document.getElementById('prod-name').value;
    const category = document.getElementById('prod-category').value;
    const price = document.getElementById('prod-price').value;
    const image = document.getElementById('prod-image').value;
    const description = document.getElementById('prod-desc').value;

    if (!name || !price || !image || !description) {
        alert('Please fill all fields');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name,
                category,
                price: parseFloat(price),
                image,
                description
            })
        });

        if (response.ok) {
            alert('✨ Product added successfully!');
            document.getElementById('prod-name').value = '';
            document.getElementById('prod-price').value = '';
            document.getElementById('prod-image').value = '';
            document.getElementById('prod-desc').value = '';
        } else {
            throw new Error('Failed to add product');
        }
    } catch (error) {
        console.error('Error adding product:', error);
        alert('❌ Error adding product.');
    }
}

window.addEventListener('load', initAdmin);
