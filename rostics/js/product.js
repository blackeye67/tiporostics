document.addEventListener('DOMContentLoaded', () => {
    const utils = window.utils;
    utils.updateCartCount();
    
    // Получаем ID товара из URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        window.location.href = 'index.html';
        return;
    }
    
    const product = utils.findProduct(productId);
    if (!product) {
        window.location.href = 'index.html';
        return;
    }
    
    renderProduct(product);
});

function renderProduct(product) {
    const container = document.getElementById('productContainer');
    const utils = window.utils;
    
    const imageHtml = product.image 
        ? `<img src="${product.image}" alt="${product.name}">` 
        : `<i class="fas fa-${utils.catIcon(product.category)}"></i>`;
    
    let badges = '';
    if (!product.inStock) {
        badges = '<span class="badge badge-soldout"><i class="fas fa-ban"></i> РАСПРОДАНО</span>';
    } else if (product.novelty) {
        badges = '<span class="badge badge-new">НОВИНКА</span>';
    }
    
    container.innerHTML = `
        <a href="index.html" class="back-link btn"><i class="fas fa-arrow-left"></i> Назад в меню</a>
        <div class="product-detail">
            <div class="product-image-large">${imageHtml}</div>
            <div class="product-info-large">
                ${badges}
                <h1 class="product-name-large">${product.name}</h1>
                <div class="product-price-large">${utils.formatPrice(product.price)}</div>
                ${product.desc ? `<div class="product-desc-large">${product.desc}</div>` : ''}
                
                <div class="product-meta">
                    <p><i class="fas fa-tag"></i> Категория: ${window.appData.categoryTitles[product.category]}</p>
                    <p><i class="fas fa-box"></i> ${product.inStock ? 'В наличии' : 'Нет в наличии'}</p>
                </div>
                
                <div class="product-actions">
                    <button class="btn btn-large" id="addToCartBtn" ${!product.inStock ? 'disabled' : ''}>
                        <i class="fas fa-cart-plus"></i> Добавить в корзину
                    </button>
                    <a href="cart.html" class="btn btn-large">
                        <i class="fas fa-shopping-cart"></i> Перейти в корзину
                    </a>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('addToCartBtn')?.addEventListener('click', () => {
        if (window.utils.addToCart(product.id)) {
            alert('✅ Товар добавлен в корзину!');
            window.utils.updateCartCount();
        }
    });
}