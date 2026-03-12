document.addEventListener('DOMContentLoaded', () => {
    const utils = window.utils;
    utils.updateCartCount();
    renderTabs();
    renderShop('novelties');
    
    // Обработчики навигации
    document.getElementById('homeLink').addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'index.html';
    });
});

function renderTabs() {
    const container = document.getElementById('sectionTabs');
    container.innerHTML = '';
    
    for (let [key, title] of Object.entries(window.appData.categoryTitles)) {
        const a = document.createElement('a');
        a.href = '#';
        a.dataset.cat = key;
        a.textContent = title;
        a.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.page-nav a').forEach(link => link.classList.remove('active'));
            a.classList.add('active');
            scrollToCategory(key);
        });
        container.appendChild(a);
    }
    container.firstChild?.classList.add('active');
}

function scrollToCategory(catId) {
    const element = document.getElementById(catId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function renderShop() {
    const main = document.getElementById('mainContent');
    let html = '';
    
    for (let [catKey, items] of Object.entries(window.appData.menuData)) {
        if (!items.length) continue;
        const title = window.appData.categoryTitles[catKey] || catKey;
        
        html += `<section id="${catKey}">`;
        html += `<div class="page-head"><h1>${title}</h1></div>`;
        html += `<div class="category-wrapper"><div class="category-block">`;
        html += `<div class="category-title"><i class="fas fa-${window.utils.catIcon(catKey)}"></i> ${title}</div>`;
        html += `<div class="category-grid">`;
        
        items.forEach(item => {
            const soldOutClass = item.inStock ? '' : 'sold-out';
            const imageHtml = item.image 
                ? `<img src="${item.image}" alt="${item.name}">` 
                : `<i class="fas fa-${window.utils.catIcon(catKey)}"></i>`;
            
            html += `<a href="product.html?id=${item.id}" class="product-item ${soldOutClass}">`;
            html += `<div class="image-placeholder">${imageHtml}</div>`;
            html += `<div class="product-info">`;
            
            if (!item.inStock) {
                html += '<span class="badge badge-soldout"><i class="fas fa-ban"></i> РАСПРОДАНО</span>';
            } else if (item.novelty) {
                html += '<span class="badge badge-new">НОВИНКА</span>';
            }
            
            html += `<div class="product-name">${item.name}</div>`;
            if (item.desc) html += `<div class="product-desc">${item.desc}</div>`;
            html += `<div class="product-price">${window.utils.formatPrice(item.price)}</div>`;
            html += `</div></a>`;
        });
        
        html += `</div></div></div></section>`;
    }
    
    main.innerHTML = html;
}