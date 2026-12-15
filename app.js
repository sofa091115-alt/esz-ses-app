// ==========================================
// СПРАВОЧНИКИ (Данные из Excel)
// ==========================================

const spravochnikSES = [
    { id: 1, name: "Светлинская СЭС (ПК 1, ПК 2)", responsible: "Овечкин Александр Александрович" },
    { id: 2, name: "Оренбургская СЭС 1", responsible: "Запольский Дмитрий Валерьевич" },
    { id: 3, name: "Новосергиевская СЭС (Оренбургская СЭС 4)", responsible: "Запольский Дмитрий Валерьевич" },
    { id: 4, name: "Сакмарская СЭС (Орская СЭС)", responsible: "Веселов Владимир Николаевич" },
    { id: 5, name: "Державинская СЭС", responsible: "Веселов Владимир Николаевич" },
    { id: 6, name: "Оренбургская СЭС 5", responsible: "Веселов Владимир Николаевич" },
    { id: 7, name: "Сорочинская СЭС (Оренбургская СЭС 3)", responsible: "Нелин Николай Иванович" },
    { id: 8, name: "Чкаловская СЭС", responsible: "Сафиулин Винир Талгатович" },
    { id: 9, name: "Елшанская СЭС", responsible: "Вовк Дмитрий Сергеевич" },
    { id: 10, name: "Григорьевская СЭС", responsible: "Шерухаев Игорь Олегович" },
    { id: 11, name: "Новопереволоцкая СЭС", responsible: "Чернышев Сергей Викторович" },
    { id: 12, name: "Переволоцкая СЭС", responsible: "Чернышев Сергей Викторович" },
    { id: 13, name: "Плешановская СЭС", responsible: "Бахтияров Рашит Миршитович" },
    { id: 14, name: "Грачевская СЭС", responsible: "Бердин Алексей Констатинович" },
    { id: 15, name: "Соль-Илецкая СЭС", responsible: "Быстров Игорь Владимирович" },
    { id: 16, name: "Домбаровская СЭС", responsible: "Болдов Александр Николаевич" },
    { id: 17, name: "Кош-Агачская СЭС", responsible: "Осатаев Досбол Кабдельгалымович" },
    { id: 18, name: "Усть-Канская СЭС", responsible: "Тадыров Юрий Николаевич" },
    { id: 19, name: "Онгудайская СЭС", responsible: "Анисимова Лидия Александровна" },
    { id: 20, name: "Майминская СЭС", responsible: "Телетов Амыр Эмелчи-Мергенович" },
    { id: 21, name: "Ининская СЭС", responsible: "Бабаев Артем Акимович" },
    { id: 22, name: "Чемальская СЭС", responsible: "Шадрин Фидель Анатольевич" },
    { id: 23, name: "Усть-Коксинская СЭС", responsible: "Калмыков Владимир Иванович" },
    { id: 24, name: "Нововаршавская СЭС", responsible: "Красюк Иван Сергеевич" },
    { id: 25, name: "Русско-Полянская СЭС", responsible: "Футкарадзе Радион Мурманович" },
    { id: 26, name: "СЭС Авангард", responsible: "Не назначен" },
    { id: 27, name: "Бичурская СЭС", responsible: "Луговский Кузьма Николаевич" },
    { id: 28, name: "Хоринская СЭС", responsible: "Цыбиков Жаргал Максимович" },
    { id: 29, name: "Торейская СЭС", responsible: "Зайцев Сергей Степанович" },
    { id: 30, name: "Джидинская СЭС", responsible: "Гармаев Болот Базарович" },
    { id: 31, name: "Новобичурская СЭС", responsible: "Челюбеев Олег Александрович" },
    { id: 32, name: "Борзинская СЭС", responsible: "Мирсанов Михаил Иванович" },
    { id: 33, name: "Читинская СЭС", responsible: "Домашевская Елена Алексеевна" },
    { id: 34, name: "Черновская СЭС", responsible: "Домашевская Елена Алексеевна" },
    { id: 35, name: "Абагатуйская СЭС", responsible: "Сараев Алексей Иннокентьевич" },
    { id: 36, name: "Адыгейская СЭС", responsible: "Мисунов Мадин Андреевич" },
    { id: 37, name: "Шовгеновская СЭС", responsible: "Кохужев Сафербий Асланович" },
    { id: 38, name: "Лабинская СЭС", responsible: "Маслов Ададимир Александрович" },
    { id: 39, name: "Северская СЭС (4,9х9)", responsible: "Волик Сергей Викторович" },
    { id: 40, name: "Ахтубинская СЭС", responsible: "Калиев Мурат Карлибаевич" },
    { id: 41, name: "Лиманская СЭС", responsible: "Глебов Александр Владимирович" },
    { id: 42, name: "Богдинская СЭС", responsible: "Гужвин Александр Алексеевич" },
    { id: 43, name: "СЭС Нива", responsible: "Жавров Сергей Леонидович" },
    { id: 44, name: "Фунтовская СЭС", responsible: "Жавров Сергей Леонидович" },
    { id: 45, name: "Болхунская СЭС", responsible: "Не назначен" },
    { id: 46, name: "Лаганская СЭС", responsible: "Насунов Эрдни-Горя Алексеевич" },
    { id: 47, name: "Малодербетовская СЭС", responsible: "Бакаев Михаил Мутулович" },
    { id: 48, name: "Яшкульская СЭС", responsible: "Бембеев Санал Борисович" },
    { id: 49, name: "Красинская СЭС", responsible: "Насунов Эрдни-Горя Алексеевич" },
    { id: 50, name: "Южно-Сухокумская СЭС", responsible: "Рамазанов Омари Рамазанович" },
    { id: 51, name: "Ногайская СЭС (Чолпан)", responsible: "Исаков Карим Магомедович" },
    { id: 52, name: "СЭС Зодиак", responsible: "Османов Касум Азимович" },
    { id: 53, name: "Наурская СЭС", responsible: "Такаев Сайпудди Ахмадович" },
    { id: 54, name: "СЭС Ачхой-Мартановская", responsible: "Зайпулаев Хасан Абдулвахабович" },
    { id: 55, name: "Курчалоевская СЭС (Предгорная)", responsible: "Тимирсултанов Абдулла Алиевич" },
    { id: 56, name: "Пугачевская СЭС", responsible: "Трофимов Игорь Юрьевич" },
    { id: 57, name: "Орловгайская СЭС", responsible: "Лукьянов Александр Николаевич" },
    { id: 58, name: "Новоузенская СЭС", responsible: "Ершов Сергей Алексеевич" },
    { id: 59, name: "Дергачевская СЭС", responsible: "Гребенщиков Дмитрий Геннадьевич" },
    { id: 60, name: "Александро Гайская СЭС", responsible: "Не назначен" },
    { id: 61, name: "Бурибаевская СЭС", responsible: "Пикалов Виктор Викторович" },
    { id: 62, name: "Исянгуловская СЭС", responsible: "Прокофьев Игорь Владимирович" },
    { id: 63, name: "Бугульчанская СЭС", responsible: "Звягинцев Сергей Анатольевич" },
    { id: 64, name: "Верхняя, Нижняя Бурзянская СЭС", responsible: "Шамигулов Галимьян Сабирьянович" },
    { id: 65, name: "Свердловская СЭС", responsible: "Мотыхляев Виталий Николаевич" },
    { id: 66, name: "Дежневская СЭС", responsible: "Кравцов Сергей Викторович" },
    { id: 67, name: "Семеновская СЭС", responsible: "Кравцов Сергей Викторович" },
    { id: 68, name: "Октябрьская СЭС", responsible: "Не назначен" },
    { id: 69, name: "Смирновская СЭС", responsible: "Не назначен" }
];

const spravochnikESZ = [
    { kod: 1, name: "Изолирующая штанга оперативная", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: 24 },
    { kod: 2, name: "Изолирующая универсальная", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: 24 },
    { kod: 3, name: "Указатель напряжения", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: 12 },
    { kod: 4, name: "Изолирующие клещи", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: 24 },
    { kod: 5, name: "Электроизмерительные клещи", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: null },
    { kod: 6, name: "Диэлектрический ковер", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: null },
    { kod: 7, name: "Подставки изолирующие", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: null },
    { kod: 8, name: "Указатель напряжения для проверки совпадения фаз", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: 12 },
    { kod: 9, name: "Устройство для дистанционного прокола кабеля", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: 12 },
    { kod: 10, name: "Изолированная приставная лестница", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: 6 },
    { kod: 11, name: "Изолированная приставная стремянка", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: 6 },
    { kod: 12, name: "Индивидуальный сигнализатор напряжения автоматический", category: "Устройства сигнализации", unit: "шт.", inspect: 6, test: null },
    { kod: 13, name: "Индивидуальный сигнализатор напряжения ручной", category: "Устройства сигнализации", unit: "шт.", inspect: 6, test: null },
    { kod: 14, name: "Диэлектрические перчатки", category: "СИЗ от поражения током", unit: "пара", inspect: 6, test: 6 },
    { kod: 15, name: "Диэлектрические перчатки (для пожарных)", category: "СИЗ от поражения током", unit: "пара", inspect: 6, test: 6 },
    { kod: 16, name: "Диэлектрические боты", category: "СИЗ от поражения током", unit: "пара", inspect: 6, test: 36 },
    { kod: 17, name: "Диэлектрические боты (для пожарных)", category: "СИЗ от поражения током", unit: "пара", inspect: 6, test: 36 },
    { kod: 18, name: "Ручной изолирующий инструмент", category: "СИЗ от поражения током", unit: "компл.", inspect: 6, test: null },
    { kod: 19, name: "Переносное заземление для РУ", category: "Токопроводящие средства", unit: "шт.", inspect: 3, test: null },
    { kod: 20, name: "Переносное заземление для ВЛ", category: "Токопроводящие средства", unit: "шт.", inspect: 3, test: null },
    { kod: 21, name: "Переносное заземление для ВЛИ", category: "Токопроводящие средства", unit: "шт.", inspect: 3, test: null },
    { kod: 22, name: "Переносное заземление для пожарных машин", category: "Токопроводящие средства", unit: "шт.", inspect: 3, test: null },
    { kod: 23, name: "Переносное заземление для подъемных сооружений", category: "Токопроводящие средства", unit: "шт.", inspect: 3, test: null },
    { kod: 24, name: "Переносное заземление для специальной техники", category: "Токопроводящие средства", unit: "шт.", inspect: 3, test: null },
    { kod: 25, name: "Защитное ограждение", category: "Оградительные устройства", unit: "шт.", inspect: 6, test: null },
    { kod: 26, name: "Плакат «НЕ ВКЛЮЧАТЬ! РАБОТАЮТ ЛЮДИ»", category: "Плакаты и знаки безопасности", unit: "шт.", inspect: 6, test: null },
    { kod: 27, name: "Плакат «НЕ ВКЛЮЧАТЬ! РАБОТА НА ЛИНИИ»", category: "Плакаты и знаки безопасности", unit: "шт.", inspect: null, test: null },
    { kod: 28, name: "Плакат «НЕ ОТКРЫВАТЬ! РАБОТАЮТ ЛЮДИ»", category: "Плакаты и знаки безопасности", unit: "шт.", inspect: null, test: null },
    { kod: 29, name: "Плакат «РАБОТА ПОД НАПРЯЖЕНИЕМ. ПОВТОРНО НЕ ВКЛЮЧАТЬ»", category: "Плакаты и знаки безопасности", unit: "шт.", inspect: null, test: null },
    { kod: 30, name: "Плакат «СТОЙ! НАПРЯЖЕНИЕ»", category: "Плакаты и знаки безопасности", unit: "шт.", inspect: null, test: null },
    { kod: 31, name: "Плакат «ИСПЫТАНИЕ. ОПАСНО ДЛЯ ЖИЗНИ»", category: "Плакаты и знаки безопасности", unit: "шт.", inspect: null, test: null },
    { kod: 32, name: "Плакат «НЕ ВЛЕЗАЙ! УБЬЕТ»", category: "Плакаты и знаки безопасности", unit: "шт.", inspect: null, test: null },
    { kod: 33, name: "Плакат «РАБОТАТЬ ЗДЕСЬ»", category: "Плакаты и знаки безопасности", unit: "шт.", inspect: null, test: null },
    { kod: 34, name: "Плакат «ВЛЕЗАТЬ ЗДЕСЬ»", category: "Плакаты и знаки безопасности", unit: "шт.", inspect: null, test: null },
    { kod: 35, name: "Плакат «ЗАЗЕМЛЕНО»", category: "Плакаты и знаки безопасности", unit: "шт.", inspect: null, test: null },
    { kod: 36, name: "Закорачивающие проводники (наброс)", category: "Прочие", unit: "шт.", inspect: 3, test: null }
];

const spravochnikKategorii = [
    { id: 1, short: "ПС", full: "Подстанция" },
    { id: 2, short: "РУ", full: "Распределительное устройство" },
    { id: 3, short: "КТП", full: "Комплексный трансформаторный пункт" },
    { id: 4, short: "Бригада", full: "Бригады по техническому обслуживанию ремонту оборудования" },
    { id: 5, short: "ПЭТЛ", full: "Передвижная электротехническая лаборатория" }
];

// ==========================================
// БАЗОВАЯ ЛОГИКА ОТОБРАЖЕНИЯ
// ==========================================

function showScreen(screenName) {
    const container = document.getElementById('screen-container');
    const navButtons = document.querySelectorAll('.nav-btn');
    
    // Сброс активного класса у кнопок
    navButtons.forEach(btn => btn.classList.remove('active'));
    
    // Простая логика переключения экранов (заготовка)
    if (screenName === 'ses-list') {
        navButtons[0].classList.add('active');
        let html = '<h2 style="margin-bottom:15px;">Список СЭС (69 объектов)</h2>';
        spravochnikSES.forEach(ses => {
            html += `
                <div class="card">
                    <h3>${ses.name}</h3>
                    <p><strong>Ответственный:</strong> ${ses.responsible}</p>
                </div>
            `;
        });
        container.innerHTML = html;
    } 
    else if (screenName === 'esz-catalog') {
        navButtons[1].classList.add('active');
        let html = '<h2 style="margin-bottom:15px;">Номенклатура ЭЗС (36 позиций)</h2>';
        spravochnikESZ.forEach(esz => {
            const testText = esz.test ? `${esz.test} мес.` : 'Не проводится';
            html += `
                <div class="card">
                    <h3>${esz.kod}. ${esz.name}</h3>
                    <p><strong>Категория:</strong> ${esz.category}</p>
                    <p><strong>Ед. изм.:</strong> ${esz.unit} | <strong>Осмотр:</strong> ${esz.inspect} мес. | <strong>Испытания:</strong> ${testText}</p>
                </div>
            `;
        });
        container.innerHTML = html;
    }
    else if (screenName === 'reports') {
        navButtons[2].classList.add('active');
        container.innerHTML = '<div class="card"><h3>📊 Отчёты</h3><p>Раздел в разработке (Этап 6)</p></div>';
    }
    else if (screenName === 'settings') {
        navButtons[3].classList.add('active');
        container.innerHTML = '<div class="card"><h3>⚙️ Настройки</h3><p>Раздел в разработке (Этап 7)</p></div>';
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    showScreen('ses-list');
});
