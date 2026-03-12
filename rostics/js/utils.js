window.utils = {
    // Получение корзины
    getCart() {
        return window.appData.cart;
    },

    // Сохранение корзины
    saveCart(cart) {
        window.appData.cart = cart;
        localStorage.setItem('rosticsCart', JSON.stringify(cart));
        this.updateCartCount();
    },

    // Обновление счетчика
    updateCartCount() {
        const count = window.appData.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.querySelectorAll('#cartCount').forEach(el => {
            el.textContent = count;
        });
    },

    // Добавление в корзину
    addToCart(product) {
        let cart = this.getCart();
        const existing = cart.find(item => item.id === product.id);
        
        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1
            });
        }
        
        this.saveCart(cart);
        alert(`✅ ${product.name} добавлен в корзину!`);
    },

    // Удаление из корзины
    removeFromCart(productId) {
        let cart = this.getCart();
        cart = cart.filter(item => item.id !== productId);
        this.saveCart(cart);
    },

    // Обновление количества
    updateQuantity(productId, delta) {
        let cart = this.getCart();
        const item = cart.find(item => item.id === productId);
        
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                cart = cart.filter(item => item.id !== productId);
            }
        }
        
        this.saveCart(cart);
        return cart;
    },

    // Очистка корзины
    clearCart() {
        this.saveCart([]);
    }
};