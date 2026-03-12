document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    window.utils.updateCartCount();
});

function renderCart() {
    const container = document.getElementById('cartContainer');
    const utils = window.utils;
    const cart = utils.getCart();
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart fa-3x" style="color: #c60b0b; margin-bottom: 20px;"></i>
                <h2>Корзина пуста</h2>
                <p>Перейдите в меню, чтобы выбрать товары</p>
                <a href="index.html" class="btn" style="margin-top: 20px;">Перейти в меню</a>
            </div>
        `;
        return;
    }
    
    let total = 0;
    let itemsHtml = '';
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        itemsHtml += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <i class="fas fa-box"></i>
                </div>
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <div class="cart-item-price">${item.price} ₽</div>
                </div>
                <div class="cart-item-actions">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">−</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                </div>
                <div>${item.price * item.quantity} ₽</div>
                <button class="remove-btn" onclick="removeItem('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    container.innerHTML = `
        ${itemsHtml}
        <div class="cart-summary">
            <span>Итого:</span>
            <span>${total} ₽</span>
        </div>
        <div class="cart-actions">
            <button class="btn btn-danger" onclick="clearCart()">Очистить корзину</button>
            <button class="btn" onclick="checkout()">Оформить заказ</button>
        </div>
    `;
}

function updateQuantity(id, delta) {
    const cart = window.utils.updateQuantity(id, delta);
    renderCart();
}

function removeItem(id) {
    window.utils.removeFromCart(id);
    renderCart();
}

function clearCart() {
    if (confirm('Очистить корзину?')) {
        window.utils.clearCart();
        renderCart();
    }
}

function checkout() {
    alert('Спасибо за заказ! Демо-версия, оплата не реализована.');
}