const langData = {
    uz: {
        searchPlaceholder: "Mahsulot qidirish...",
        navHome: "Bosh sahifa",
        navCat: "Kategoriyalar",
        navContact: "Aloqa",
        navCabinet: "Kabinet",
        navCart: "Savat",
        
        heroBadge: "SUPER AKSIYA",
        heroTitle: "Texnologiya <br><span>yangi bosqichda</span>",
        heroBtn: "Hozir xarid qilish",
        catPhones: "Telefonlar",
        catLaptops: "Noutbuklar",
        catHeadphones: "Quloqchinlar",
        catWatches: "Smart soatlar",
        catChargers: "Quvvatlagichlar",
        catPowerbanks: "Powerbanklar",
        sectionTitle: "Mashhur mahsulotlar",
        btnCart: "Savatga qo'shish",
        goCart: "Savatga o'tish"
    },
    ru: {
        searchPlaceholder: "Поиск товаров...",
        navHome: "Главная",
        navCat: "Категории",
        navContact: "Контакты",
        navCabinet: "Кабинет",
        navCart: "Корзина",
        
        heroBadge: "СУПЕР АКЦИЯ",
        heroTitle: "Технологии <br><span>на новом уровне</span>",
        heroBtn: "Купить сейчас",
        catPhones: "Телефоны",
        catLaptops: "Ноутбуки",
        catHeadphones: "Наушники",
        catWatches: "Смарт-часы",
        catChargers: "Зарядные устройства",
        catPowerbanks: "Повербанки",
        sectionTitle: "Популярные товары",
        btnCart: "В корзину",
        goCart: "В корзину"
    }
};

function changeLanguage(lang) {
    localStorage.setItem('selectedLang', lang);
    
    const select = document.getElementById('langSelect');
    if(select) select.value = lang;
    
    const searchInput = document.getElementById('searchInput');
    if(searchInput) searchInput.placeholder = langData[lang].searchPlaceholder;

    for (let key in langData[lang]) {
        const element = document.getElementById(key);
        if (element) {
            if (key === 'heroTitle') {
                element.innerHTML = langData[lang][key]; // HTML teglari bilan render qilish
            } else {
                element.innerText = langData[lang][key]; // Oddiy matn
            }
        }
    }

    if (typeof renderProducts === "function") {
        renderProducts();
    }
}

function triggerLanguageChange(lang) {
    localStorage.setItem('selectedLang', lang);
    window.location.reload();
}

function initLanguage() {
    const savedLang = localStorage.getItem('selectedLang') || 'uz';
    changeLanguage(savedLang);
}

document.addEventListener('DOMContentLoaded', initLanguage);