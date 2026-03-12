// Общие функции для мобильной версии

// Получить корзину
function getCart() {
    return JSON.parse(localStorage.getItem('rosticsMobileCart')) || [];
}

// Сохранить корзину
function saveCart(cart) {
    localStorage.setItem('rosticsMobileCart', JSON.stringify(cart));
    updateCartCount();
}

// Обновить счетчик
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cartCount').forEach(el => {
        el.textContent = count;
    });
}

// Показать уведомление
function showToast(message = '✅ Товар добавлен в корзину') {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    }
}

// Добавить в корзину
function addToCart(product) {
    let cart = getCart();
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
    
    saveCart(cart);
    showToast();
}

// Поиск
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const products = document.querySelectorAll('.product-card');
        
        products.forEach(product => {
            const name = product.querySelector('.product-name')?.textContent.toLowerCase() || '';
            if (name.includes(term)) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
    });
}