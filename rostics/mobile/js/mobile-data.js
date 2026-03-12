// Данные для мобильной версии
const mobileMenuData = {
    novelties: [
        { id: 'n1', name: 'Азия Бургер', price: 329, desc: 'Острый азиатский бургер с соусом том ям', inStock: true, novelty: true },
        { id: 'n2', name: 'Ягодный Глинтвейн', price: 149, desc: 'Безалкогольный глинтвейн с ягодами', inStock: true, novelty: true }
    ],
    burgers: [
        { id: 'b1', name: 'Маэстро Бургер Блю Чиз', price: 544, desc: 'Говяжья котлета, сыр с плесенью', inStock: true, novelty: false },
        { id: 'b2', name: 'Маэстро Чиз Бургер', price: 523, desc: 'Двойная порция сыра чеддер', inStock: true, novelty: false },
        { id: 'b3', name: 'Чикен Бургер', price: 289, desc: 'Куриная котлета, салат', inStock: true, novelty: true }
    ],
    rolls: [
        { id: 'r1', name: 'Азия Ролл с креветками', price: 361, desc: 'Креветка темпура, огурец', inStock: true, novelty: true },
        { id: 'r2', name: 'Азия Ролл с курицей', price: 293, desc: 'Курица терияки, омлет', inStock: true, novelty: false }
    ],
    combos: [
        { id: 'c1', name: '2 Азиатских Ролла', price: 650, desc: 'Два ролла с креветкой и напиток', inStock: true, novelty: true },
        { id: 'c2', name: '2 Азиатских Бургера', price: 578, desc: 'Два бургера и картофель', inStock: true, novelty: true }
    ],
    baskets: [
        { id: 'bs1', name: 'Баскет 11 Острых', price: 793, desc: '11 Крылышек + 11 Наггетсов', inStock: true, novelty: false },
        { id: 'bs2', name: 'Домашний Баскет', price: 1062, desc: 'Стрипсы, наггетсы, крылья', inStock: true, novelty: false }
    ],
    chicken: [
        { id: 'ch1', name: 'Дабл Чикен', price: 326, desc: 'Двойная порция куриного филе', inStock: true, novelty: false },
        { id: 'ch2', name: 'Острые Крылышки', price: 222, desc: '6 острых крылышек', inStock: true, novelty: false }
    ],
    potatoes: [
        { id: 'p1', name: 'Сырные палочки', price: 160, desc: '4 сырные палочки', inStock: true, novelty: false },
        { id: 'p2', name: 'Картофель Фри', price: 94, desc: 'Стандартная порция', inStock: true, novelty: false }
    ],
    drinks: [
        { id: 'd1', name: 'Кофе Капучино', price: 98, desc: 'Классический капучино', inStock: true, novelty: false },
        { id: 'd2', name: 'Чай Черный', price: 114, desc: 'Черный чай', inStock: true, novelty: false }
    ]
};

const categoryInfo = {
    novelties: { title: 'Новинки', icon: 'crown' },
    burgers: { title: 'Бургеры', icon: 'burger' },
    rolls: { title: 'Роллы', icon: 'utensils' },
    combos: { title: 'Комбо', icon: 'star' },
    baskets: { title: 'Баскеты', icon: 'basket-shopping' },
    chicken: { title: 'Курица', icon: 'fire' },
    potatoes: { title: 'Картофель', icon: 'potato' },
    drinks: { title: 'Напитки', icon: 'mug-hot' }
};