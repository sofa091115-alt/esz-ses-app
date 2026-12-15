// ==========================================
// 1. ПОЛНЫЕ СПРАВОЧНИКИ (Из Excel)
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
    { kod: 1, name: "Изолирующая штанга оперативная", category: "Изолирующие (электроизоляционные) средства и устройства", unit: "шт.", inspect: 6, test: 24 },
    { kod: 2, name: "Изолирующая универсальная", category: "Изолирующие (электроизоляционные) средства и устройства", unit: "шт.", inspect: 6, test: 24 },
    { kod: 3, name: "Указатель напряжения", category: "Изолирующие (электроизоляционные) средства и устройства", unit: "шт.", inspect: 6, test: 12 },
    { kod: 4, name: "Изолирующие клещи", category: "Изолирующие (электроизоляционные) средства и устройства", unit: "шт.", inspect: 6, test: 24 },
    { kod: 5, name: "Электроизмерительные клещи", category: "Изолирующие (электроизоляционные) средства и устройства", unit: "шт.", inspect: 6, test: null },
    { kod: 6, name: "Диэлектрический ковер", category: "Изолирующие (электроизоляционные) средства и устройства", unit: "шт.", inspect: 6, test: null },
    { kod: 7, name: "Подставки изолирующие", category: "Изолирующие (электроизоляционные) средства и устройства", unit: "шт.", inspect: 6, test: null },
    { kod: 8, name: "Указатель напряжения для проверки совпадения фаз", category: "Изолирующие (электроизоляционные) средства и устройства", unit: "шт.", inspect: 6, test: 12 },
    { kod: 9, name: "Устройство для дистанционного прокола (разрезания) кабеля", category: "Изолирующие (электроизоляционные) средства и устройства", unit: "шт.", inspect: 6, test: 12 },
    { kod: 10, name: "Изолированная приставная лестница", category: "Изолирующие (электроизоляционные) средства и устройства", unit: "шт.", inspect: 6, test: 6 },
    { kod: 11, name: "Изолированная приставная стремянка", category: "Изолирующие (электроизоляционные) средства и устройства", unit: "шт.", inspect: 6, test: 6 },
    { kod: 12, name: "Индивидуальный сигнализатор напряжения автоматический", category: "Устройства сигнализации", unit: "шт.", inspect: 6, test: null },
    { kod: 13, name: "Индивидуальный сигнализатор напряжения ручной", category: "Устройства сигнализации", unit: "шт.", inspect: 6, test: null },
    { kod: 14, name: "Диэлектрические перчатки", category: "Средства индивидуальной защиты от поражения электрическим током", unit: "пара", inspect: 6, test: 6 },
    { kod: 15, name: "Диэлектрические перчатки (для пожарных подразделений)", category: "Средства индивидуальной защиты от поражения электрическим током", unit: "пара", inspect: 6, test: 6 },
    { kod: 16, name: "Диэлектрические боты", category: "Средства индивидуальной защиты от поражения электрическим током", unit: "пара", inspect: 6, test: 36 },
    { kod: 17, name: "Диэлектрические боты (для пожарных подразделений)", category: "Средства индивидуальной защиты от поражения электрическим током", unit: "пара", inspect: 6, test: 36 },
    { kod: 18, name: "Ручной изолирующий инструмент", category: "Средства индивидуальной защиты от поражения электрическим током", unit: "компл.", inspect: 6, test: null },
    { kod: 19, name: "Переносное заземление для РУ", category: "Токопроводящие средства защиты", unit: "шт.", inspect: 3, test: null },
    { kod: 20, name: "Переносное заземление для ВЛ", category: "Токопроводящие средства защиты", unit: "шт.", inspect: 3, test: null },
    { kod: 21, name: "Переносное заземление для ВЛИ", category: "Токопроводящие средства защиты", unit: "шт.", inspect: 3, test: null },
    { kod: 22, name: "Переносное заземление для пожарных машин", category: "Токопроводящие средства защиты", unit: "шт.", inspect: 3, test: null },
    { kod: 23, name: "Переносное заземление для подъемных сооружений", category: "Токопроводящие средства защиты", unit: "шт.", inspect: 3, test: null },
    { kod: 24, name: "Переносное заземление для специальной техники", category: "Токопроводящие средства защиты", unit: "шт.", inspect: 3, test: null },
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
// 2. УПРАВЛЕНИЕ ДАННЫМИ (LocalStorage)
// ==========================================
const STORAGE_KEY = 'esz_ses_inventory_v1';

function getInventory() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveInventory(inventory) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inventory));
}

function addESZToSES(sesId, eszKod, invNumber, location) {
    const inventory = getInventory();
    const newItem = {
        id: Date.now().toString(),
        sesId: parseInt(sesId),
        eszKod: parseInt(eszKod),
        invNumber: invNumber,
        location: location,
        dateAdded: new Date().toISOString().split('T')[0],
        lastInspect: null,
        lastTest: null,
        status: 'active'
    };
    inventory.push(newItem);
    saveInventory(inventory);
}

function updateInspection(itemId, date, result) {
    const inventory = getInventory();
    const item = inventory.find(i => i.id === itemId);
    if (item) {
        item.lastInspect = date;
        item.inspectResult = result;
        item.status = result === 'Годен' ? 'active' : 'broken';
        saveInventory(inventory);
    }
}

// ==========================================
// 3. ЛОГИКА ОТОБРАЖЕНИЯ ЭКРАНОВ
// ==========================================
let currentSESId = null;

function showScreen(screenName, param = null) {
    const container = document.getElementById('screen-container');
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => btn.classList.remove('active'));

    if (screenName === 'ses-list') {
        navButtons[0].classList.add('active');
        let html = '<h2 style="margin-bottom:15px;">Список СЭС (69 объектов)</h2>';
        // Добавим простой поиск
        html += `<input type="text" id="sesSearch" placeholder="🔍 Поиск по названию или ответственному..." style="width:100%; padding:10px; margin-bottom:15px; border:1px solid #e5e7eb; border-radius:6px;" oninput="filterSES(this.value)">`;
        html += '<div id="ses-list-container">';
        spravochnikSES.forEach(ses => {
            const count = getInventory().filter(i => i.sesId === ses.id).length;
            html += `
                <div class="card ses-card" data-name="${ses.name.toLowerCase()} ${ses.responsible.toLowerCase()}" onclick="showSESDetails(${ses.id})">
                    <h3>${ses.name}</h3>
                    <p><strong>Ответственный:</strong> ${ses.responsible}</p>
                    <p><span class="badge badge-info">ЭЗС на объекте: ${count}</span></p>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    } 
    else if (screenName === 'ses-details') {
        currentSESId = param;
        const ses = spravochnikSES.find(s => s.id === currentSESId);
        const inventory = getInventory().filter(i => i.sesId === currentSESId);
        
        let html = `
            <button class="back-btn" onclick="showScreen('ses-list')">← Назад к списку СЭС</button>
            <h2 style="margin-bottom:5px;">${ses.name}</h2>
            <p style="margin-bottom:20px; color:#6b7280;">Отв: ${ses.responsible}</p>
            
            <button class="btn btn-success" onclick="showAddESZForm(${ses.id})">➕ Добавить ЭЗС на объект</button>
            
            <div class="section-title">Инвентарь ЭЗС (${inventory.length})</div>
        `;

        if (inventory.length === 0) {
            html += `<div class="empty-state"><span>📦</span>На этом объекте пока нет учтённых ЭЗС.<br>Нажмите кнопку выше, чтобы добавить.</div>`;
        } else {
            inventory.forEach(item => {
                const eszInfo = spravochnikESZ.find(e => e.kod === item.eszKod) || { name: "Неизвестно", unit: "шт." };
                const statusBadge = item.status === 'active' ? '<span class="badge badge-ok">Годен</span>' : 
                                   (item.status === 'broken' ? '<span class="badge badge-danger">Не годен</span>' : '<span class="badge badge-warn">Требует внимания</span>');
                
                html += `
                    <div class="card" onclick="showItemDetails('${item.id}')">
                        <h3>${eszInfo.name} ${statusBadge}</h3>
                        <p><strong>Инв. №:</strong> ${item.invNumber} | <strong>Место:</strong> ${item.location}</p>
                        <p style="font-size:0.8rem; color:#6b7280;">Добавлен: ${item.dateAdded} | Последний осмотр: ${item.lastInspect || 'Не проводился'}</p>
                    </div>
                `;
            });
        }
        container.innerHTML = html;
    }
    else if (screenName === 'add-esz') {
        const sesId = param;
        let options = spravochnikESZ.map(e => `<option value="${e.kod}">${e.kod}. ${e.name} (${e.unit})</option>`).join('');
        
        container.innerHTML = `
            <button class="back-btn" onclick="showScreen('ses-details', ${sesId})">← Назад</button>
            <h2 style="margin-bottom:20px;">Добавление ЭЗС</h2>
            <form onsubmit="handleAddESZ(event, ${sesId})">
                <div class="form-group">
                    <label>Тип средства защиты (ЭЗС)</label>
                    <select name="eszKod" required>${options}</select>
                </div>
                <div class="form-group">
                    <label>Инвентарный / Заводской номер</label>
                    <input type="text" name="invNumber" placeholder="Например: 00145" required>
                </div>
                <div class="form-group">
                    <label>Место хранения на объекте</label>
                    <input type="text" name="location" placeholder="Например: Щит 0.4 кВ, Пост №1" required>
                </div>
                <button type="submit" class="btn">Сохранить ЭЗС</button>
            </form>
        `;
    }
    else if (screenName === 'item-details') {
        const itemId = param;
        const item = getInventory().find(i => i.id === itemId);
        if (!item) return showScreen('ses-details', currentSESId);
        
        const eszInfo = spravochnikESZ.find(e => e.kod === item.eszKod);
        const sesInfo = spravochnikSES.find(s => s.id === item.sesId);
        const today = new Date().toISOString().split('T')[0];

        let html = `
            <button class="back-btn" onclick="showScreen('ses-details', ${currentSESId})">← Назад к списку</button>
            <h2 style="margin-bottom:10px;">${eszInfo.name}</h2>
            <div class="card" style="cursor:default; margin-bottom:20px;">
                <p><strong>Объект:</strong> ${sesInfo.name}</p>
                <p><strong>Инв. №:</strong> ${item.invNumber}</p>
                <p><strong>Место:</strong> ${item.location}</p>
                <p><strong>Статус:</strong> ${item.status === 'active' ? '✅ Годен' : '❌ Не годен'}</p>
                <p><strong>Последний осмотр:</strong> ${item.lastInspect || 'Не проводился'}</p>
                <p><strong>Периодичность осмотра:</strong> ${eszInfo.inspect ? `каждые ${eszInfo.inspect} мес.` : 'Не установлена'}</p>
            </div>
            <button class="btn btn-success" onclick="showInspectionForm('${item.id}')">📝 Провести осмотр</button>
            <button class="btn btn-danger" style="margin-top:10px;" onclick="deleteItem('${item.id}')">🗑️ Удалить из учёта</button>
        `;
        container.innerHTML = html;
    }
    else if (screenName === 'inspection-form') {
        const itemId = param;
        const today = new Date().toISOString().split('T')[0];
        container.innerHTML = `
            <button class="back-btn" onclick="showScreen('item-details', '${itemId}')">← Назад</button>
            <h2 style="margin-bottom:20px;">Проведение осмотра</h2>
            <form onsubmit="handleInspection(event, '${itemId}')">
                <div class="form-group">
                    <label>Дата осмотра</label>
                    <input type="date" name="date" value="${today}" required>
                </div>
                <div class="form-group">
                    <label>Результат осмотра</label>
                    <select name="result" required>
                        <option value="Годен">Годен</option>
                        <option value="Не годен">Не годен (требует замены/ремонта)</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-success">Сохранить результат осмотра</button>
            </form>
        `;
    }
    else if (screenName === 'esz-catalog') {
        navButtons[1].classList.add('active');
        let html = '<h2 style="margin-bottom:15px;">Справочник ЭЗС (36 позиций)</h2>';
        html += `<input type="text" placeholder="🔍 Поиск по названию..." style="width:100%; padding:10px; margin-bottom:15px; border:1px solid #e5e7eb; border-radius:6px;" oninput="filterESZ(this.value)">`;
        html += '<div id="esz-list-container">';
        spravochnikESZ.forEach(esz => {
            const testText = esz.test ? `${esz.test} мес.` : 'Не проводится';
            html += `
                <div class="card esz-card" data-name="${esz.name.toLowerCase()}" style="cursor: default;">
                    <h3>${esz.kod}. ${esz.name}</h3>
                    <p><strong>Категория:</strong> ${esz.category}</p>
                    <p><strong>Ед. изм.:</strong> ${esz.unit} | <strong>Осмотр:</strong> ${esz.inspect ? esz.inspect + ' мес.' : 'Нет'} | <strong>Испытания:</strong> ${testText}</p>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    }
    else {
        container.innerHTML = `<div class="card"><h3>🚧 Раздел в разработке</h3><p>Эта функция будет добавлена на следующих этапах.</p></div>`;
    }
}

// ==========================================
// 4. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ==========================================
function showSESDetails(sesId) { showScreen('ses-details', sesId); }
function showAddESZForm(sesId) { showScreen('add-esz', sesId); }
function showItemDetails(itemId) { showScreen('item-details', itemId); }
function showInspectionForm(itemId) { showScreen('inspection-form', itemId); }

function filterSES(query) {
    const q = query.toLowerCase();
    document.querySelectorAll('.ses-card').forEach(card => {
        card.style.display = card.dataset.name.includes(q) ? 'block' : 'none';
    });
}

function filterESZ(query) {
    const q = query.toLowerCase();
    document.querySelectorAll('.esz-card').forEach(card => {
        card.style.display = card.dataset.name.includes(q) ? 'block' : 'none';
    });
}

function deleteItem(itemId) {
    if (confirm('Вы уверены, что хотите удалить эту запись из учёта?')) {
        let inventory = getInventory();
        inventory = inventory.filter(i => i.id !== itemId);
        saveInventory(inventory);
        showScreen('ses-details', currentSESId);
    }
}

function handleAddESZ(event, sesId) {
    event.preventDefault();
    const formData = new FormData(event.target);
    addESZToSES(sesId, formData.get('eszKod'), formData.get('invNumber'), formData.get('location'));
    alert('Средство защиты успешно добавлено!');
    showScreen('ses-details', sesId);
}

function handleInspection(event, itemId) {
    event.preventDefault();
    const formData = new FormData(event.target);
    updateInspection(itemId, formData.get('date'), formData.get('result'));
    alert('Результат осмотра сохранён!');
    showScreen('item-details', itemId);
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    showScreen('ses-list');
});
