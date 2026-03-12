// Глобальные данные
window.appData = {
    menuData: {
        novelties: [],
        burgers: [],
        rolls: [],
        combos: [],
        baskets: [],
        chicken: [],
        potatoes: [],
        drinks: []
    },
    categoryTitles: {
        novelties: 'Новинки',
        burgers: 'Бургеры',
        rolls: 'Роллы',
        combos: 'Комбо',
        baskets: 'Баскеты',
        chicken: 'Курица',
        potatoes: 'Картофель',
        drinks: 'Напитки'
    },
    cart: []
};

// Загрузка данных из localStorage
(function() {
    const savedCart = localStorage.getItem('rosticsCart');
    if (savedCart) {
        try {
            window.appData.cart = JSON.parse(savedCart);
        } catch (e) {
            console.error('Ошибка загрузки корзины');
        }
    }
})();