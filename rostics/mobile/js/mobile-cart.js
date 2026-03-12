// Функции для корзины

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    
    if (!cartItems) return;
    
    const cart = getCart();

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h2>Корзина пуста</h2>
                <p>Добавьте вкусные блюда из меню</p>
                <a href="index.html" class="continue-btn">В меню</a>
            </div>
        `;
        if (cartSummary) cartSummary.innerHTML = '';
        return;
    }

    let total = 0;
    let itemsHtml = '';

    cart.forEach(item => {
        total += item.price * item.quantity;
        itemsHtml += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <i class="fas fa-box"></i>
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price} ₽</div>
                </div>
                <div class="cart-item-actions">
                    <button class="cart-quantity-btn" onclick="updateCartQuantity('${item.id}', -1)">−</button>
                    <span class="cart-quantity">${item.quantity}</span>
                    <button class="cart-quantity-btn" onclick="updateCartQuantity('${item.id}', 1)">+</button>
                </div>
            </div>
        `;
    });

    cartItems.innerHTML = itemsHtml;
    
    if (cartSummary) {
        cartSummary.innerHTML = `
            <div class="cart-summary">
                <div class="summary-row">
                    <span>Итого:</span>
                    <span class="summary-total">${total} ₽</span>
                </div>
                <button class="checkout-btn" onclick="checkout()">
                    Оформить заказ
                </button>
            </div>
        `;
    }
}

function updateCartQuantity(id, delta) {
    let cart = getCart();
    const item = cart.find(item => item.id === id);
    
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== id);
        }
    }
    
    saveCart(cart);
    renderCart();
}

function checkout() {
    alert('✅ Заказ оформлен! Спасибо за покупку!');
    localStorage.removeItem('rosticsMobileCart');
    if (window.location.pathname.includes('cart.html')) {
        renderCart();
    }
    updateCartCount();
}