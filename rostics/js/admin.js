document.addEventListener('DOMContentLoaded', () => {
    renderAdmin();
    window.utils.updateCartCount();
});

function renderAdmin() {
    const container = document.getElementById('adminContainer');
    
    container.innerHTML = `
        <h2><i class="fas fa-user-cog"></i> Панель администратора</h2>
        <p>Здесь будет управление товарами</p>
        <div class="admin-grid">
            <div class="admin-card">
                <h3>Добавить товар</h3>
                <p>Функционал в разработке</p>
            </div>
        </div>
    `;
}