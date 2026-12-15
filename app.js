// ==========================================
// 1. ПОЛНЫЕ СПРАВОЧНИКИ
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

// ==========================================
// 2. УПРАВЛЕНИЕ ДАННЫМИ
// ==========================================
const STORAGE_KEY = 'esz_ses_inventory_v2'; // Новая версия хранилища

function getInventory() {
    const data = localStorage.getItem(STORAGE_KEY);
    // Миграция со старой версии
    if (!data) {
        const oldData = localStorage.getItem('esz_ses_inventory_v1');
        if (oldData) {
            const old = JSON.parse(oldData);
            const migrated = old.map(item => ({
                ...item,
                history: item.lastInspect ? [{
                    date: item.lastInspect,
                    result: item.inspectResult || 'Годен',
                    inspector: 'Миграция данных'
                }] : []
            }));
            saveInventory(migrated);
            return migrated;
        }
        return [];
    }
    return JSON.parse(data);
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
        status: 'active',
        history: [] // Журнал истории осмотров
    };
    inventory.push(newItem);
    saveInventory(inventory);
    return newItem.id;
}

function updateInspection(itemId, date, result, inspector) {
    const inventory = getInventory();
    const item = inventory.find(i => i.id === itemId);
    if (item) {
        item.lastInspect = date;
        item.inspectResult = result;
        item.status = result === 'Годен' ? 'active' : 'broken';
        // Добавляем запись в историю
        if (!item.history) item.history = [];
        item.history.push({
            date: date,
            result: result,
            inspector: inspector || 'Не указан',
            timestamp: new Date().toISOString()
        });
        saveInventory(inventory);
    }
}

// ==========================================
// 3. РАСЧЁТ СТАТУСОВ
// ==========================================
function getItemStatus(item) {
    const eszInfo = spravochnikESZ.find(e => e.kod === item.eszKod);
    if (!eszInfo || !eszInfo.inspect || !item.lastInspect) {
        return { code: 'unknown', label: 'Нет данных', class: 'badge-warn' };
    }
    const lastInspectDate = new Date(item.lastInspect);
    const nextInspectDate = new Date(lastInspectDate);
    nextInspectDate.setMonth(nextInspectDate.getMonth() + eszInfo.inspect);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((nextInspectDate - today) / (1000 * 60 * 60 * 24));
    if (diffDays < 0) {
        return { code: 'expired', label: `Просрочено (${Math.abs(diffDays)} дн.)`, class: 'badge-danger' };
    } else if (diffDays <= 30) {
        return { code: 'soon', label: `Истекает через ${diffDays} дн.`, class: 'badge-warn' };
    } else {
        return { code: 'ok', label: 'Годен', class: 'badge-ok' };
    }
}

// ==========================================
// 4. УВЕДОМЛЕНИЯ О ПРОСРОЧКАХ (при запуске)
// ==========================================
function checkAndShowNotifications() {
    const inventory = getInventory();
    const expired = inventory.filter(i => getItemStatus(i).code === 'expired').length;
    const soon = inventory.filter(i => getItemStatus(i).code === 'soon').length;
    const banner = document.getElementById('notification-banner');
    
    if (expired > 0 || soon > 0) {
        let text = '';
        let type = 'warning';
        if (expired > 0) {
            text = `🚨 Просрочено: ${expired} ЭЗС. Требуется немедленное внимание!`;
            type = 'danger';
        } else if (soon > 0) {
            text = `⚠️ Скоро истекает срок: ${soon} ЭЗС. Запланируйте осмотры.`;
        }
        banner.className = 'notification-banner ' + type;
        banner.innerHTML = `
            <span class="notif-text">${text}</span>
            <button class="notif-close" onclick="closeBanner(event)">✕</button>
        `;
        banner.style.display = 'flex';
        banner.onclick = (e) => {
            if (e.target.className !== 'notif-close') {
                showScreen('reports');
            }
        };
    }
}

function closeBanner(e) {
    e.stopPropagation();
    document.getElementById('notification-banner').style.display = 'none';
}

// ==========================================
// 5. QR-СКАНЕР
// ==========================================
let html5QrCode = null;

function startQRScanner() {
    if (typeof Html5Qrcode === 'undefined') {
        alert('Библиотека сканера не загружена. Проверьте интернет-соединение при первом запуске.');
        return;
    }
    const container = document.getElementById('screen-container');
    container.innerHTML = `
        <button class="back-btn" onclick="stopQRScanner()">← Отменить сканирование</button>
        <h2 style="margin-bottom:15px;">📷 Сканирование QR-кода</h2>
        <div class="qr-scanner-container">
            <div id="qr-reader"></div>
            <p style="margin-top:10px; font-size:0.85rem; color:#6b7280; text-align:center;">
                Наведите камеру на QR-код средства защиты
            </p>
        </div>
        <div class="card" style="cursor:default;">
            <h3>💡 Не получается считать?</h3>
            <p style="font-size:0.85rem;">Введите инвентарный номер вручную:</p>
            <input type="text" id="manual-inv" placeholder="Инв. номер" style="width:100%; padding:10px; margin-top:8px; border:1px solid #e5e7eb; border-radius:6px;">
            <button class="btn" onclick="manualSearch()">🔍 Найти</button>
        </div>
    `;
    
    html5QrCode = new Html5Qrcode("qr-reader");
    const config = { fps: 10, qrbox: { width: 250, height: 250 } };
    
    html5QrCode.start(
        { facingMode: "environment" },
        config,
        (decodedText) => {
            // QR прочитан — ищем ЭЗС по ID
            const inventory = getInventory();
            const item = inventory.find(i => i.id === decodedText);
            if (item) {
                stopQRScanner();
                currentSESId = item.sesId;
                showItemDetails(item.id);
            } else {
                alert('⚠️ QR-код не найден в базе данных.\n\nВозможно, это средство ещё не добавлено в учёт.');
            }
        },
        (errorMessage) => { /* игнорируем ошибки сканирования */ }
    ).catch(err => {
        alert('Не удалось запустить камеру: ' + err);
    });
}

function stopQRScanner() {
    if (html5QrCode && html5QrCode.isScanning) {
        html5QrCode.stop().then(() => {
            html5QrCode.clear();
            showScreen('ses-list');
        });
    } else {
        showScreen('ses-list');
    }
}

function manualSearch() {
    const inv = document.getElementById('manual-inv').value.trim();
    if (!inv) return;
    const inventory = getInventory();
    const item = inventory.find(i => i.invNumber.toLowerCase() === inv.toLowerCase());
    if (item) {
        currentSESId = item.sesId;
        showItemDetails(item.id);
    } else {
        alert('⚠️ Средство с инвентарным номером "' + inv + '" не найдено.');
    }
}

// ==========================================
// 6. ГЕНЕРАЦИЯ QR-КОДА
// ==========================================
function generateQRCode(itemId) {
    const container = document.getElementById('qr-code-container');
    if (!container) return;
    container.innerHTML = '';
    try {
        new QRCode(container, {
            text: itemId,
            width: 180,
            height: 180,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    } catch(e) {
        container.innerHTML = '<p style="color:red;">Ошибка генерации QR</p>';
    }
}

// ==========================================
// 7. ЭКСПОРТ / ИМПОРТ
// ==========================================
function exportData() {
    const inventory = getInventory();
    const exportObj = {
        version: '2.0',
        exportDate: new Date().toISOString(),
        totalItems: inventory.length,
        data: inventory
    };
    const dataStr = JSON.stringify(exportObj, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const dateStr = new Date().toISOString().split('T')[0];
    link.download = `esz-backup-${dateStr}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    alert(`✅ Резервная копия создана!\nЗаписей: ${inventory.length}`);
}

function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const imported = JSON.parse(event.target.result);
                if (!imported.data || !Array.isArray(imported.data)) {
                    throw new Error('Неверный формат файла');
                }
                if (confirm(`Загрузить ${imported.data.length} записей?\n\n⚠️ Текущие данные будут ЗАМЕНЕНЫ.`)) {
                    saveInventory(imported.data);
                    alert(`✅ Данные импортированы!\nЗаписей: ${imported.data.length}`);
                    showScreen('settings');
                }
            } catch (err) {
                alert('❌ Ошибка: ' + err.message);
            }
        };
        reader.readAsText(file);
    };
    input.click();
}

function clearAllData() {
    if (confirm('⚠️ УДАЛИТЬ ВСЕ данные?\nЭто действие НЕОБРАТИМО!')) {
        if (confirm('Точно удалить? Последнее предупреждение!')) {
            localStorage.removeItem(STORAGE_KEY);
            alert('✅ Все данные удалены.');
            showScreen('settings');
        }
    }
}

// ==========================================
// 8. ЛОГИКА ЭКРАНОВ
// ==========================================
let currentSESId = null;

function showScreen(screenName, param = null) {
    const container = document.getElementById('screen-container');
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => btn.classList.remove('active'));

    if (screenName === 'ses-list') {
        navButtons[0].classList.add('active');
        let html = `
            <button class="scan-btn" onclick="startQRScanner()">📷 Сканировать QR-код ЭЗС</button>
            <h2 style="margin-bottom:15px;">Список СЭС (69 объектов)</h2>
            <input type="text" id="sesSearch" placeholder="🔍 Поиск..." style="width:100%; padding:10px; margin-bottom:15px; border:1px solid #e5e7eb; border-radius:6px;" oninput="filterSES(this.value)">
            <div id="ses-list-container">
        `;
        spravochnikSES.forEach(ses => {
            const items = getInventory().filter(i => i.sesId === ses.id);
            const count = items.length;
            const expiredCount = items.filter(i => getItemStatus(i).code === 'expired').length;
            const soonCount = items.filter(i => getItemStatus(i).code === 'soon').length;
            html += `
                <div class="card ses-card" data-name="${ses.name.toLowerCase()} ${ses.responsible.toLowerCase()}" onclick="showSESDetails(${ses.id})">
                    <h3>${ses.name}</h3>
                    <p><strong>Ответственный:</strong> ${ses.responsible}</p>
                    <p>
                        <span class="badge badge-info">Всего: ${count}</span>
                        ${expiredCount > 0 ? `<span class="badge badge-danger">Просрочено: ${expiredCount}</span>` : ''}
                        ${soonCount > 0 ? `<span class="badge badge-warn">Скоро: ${soonCount}</span>` : ''}
                    </p>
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
            <button class="back-btn" onclick="showScreen('ses-list')">← Назад</button>
            <h2 style="margin-bottom:5px;">${ses.name}</h2>
            <p style="margin-bottom:20px; color:#6b7280;">Отв: ${ses.responsible}</p>
            <button class="btn btn-success" onclick="showAddESZForm(${ses.id})">➕ Добавить ЭЗС на объект</button>
            <div class="section-title">Инвентарь ЭЗС (${inventory.length})</div>
        `;
        if (inventory.length === 0) {
            html += `<div class="empty-state"><span>📦</span>На этом объекте пока нет учтённых ЭЗС.</div>`;
        } else {
            inventory.forEach(item => {
                const eszInfo = spravochnikESZ.find(e => e.kod === item.eszKod) || { name: "Неизвестно" };
                const status = getItemStatus(item);
                html += `
                    <div class="card" onclick="showItemDetails('${item.id}')">
                        <h3>${eszInfo.name}</h3>
                        <p><span class="badge ${status.class}">${status.label}</span></p>
                        <p><strong>Инв. №:</strong> ${item.invNumber} | <strong>Место:</strong> ${item.location}</p>
                        <p style="font-size:0.8rem; color:#6b7280;">Последний осмотр: ${item.lastInspect || 'Не проводился'}</p>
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
                    <label>Тип средства защиты</label>
                    <select name="eszKod" required>${options}</select>
                </div>
                <div class="form-group">
                    <label>Инвентарный / Заводской номер</label>
                    <input type="text" name="invNumber" placeholder="Например: 00145" required>
                </div>
                <div class="form-group">
                    <label>Место хранения</label>
                    <input type="text" name="location" placeholder="Например: Щит 0.4 кВ" required>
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
        const status = getItemStatus(item);
        const history = item.history || [];
        
        let historyHtml = '';
        if (history.length === 0) {
            historyHtml = '<p style="color:#6b7280; font-size:0.85rem;">История осмотров пуста</p>';
        } else {
            history.slice().reverse().forEach(h => {
                historyHtml += `
                    <div class="history-item ${h.result === 'Не годен' ? 'broken' : ''}">
                        <div class="history-date">${h.date} — ${h.result}</div>
                        <div class="history-meta">👤 ${h.inspector}</div>
                    </div>
                `;
            });
        }

        let html = `
            <button class="back-btn" onclick="showScreen('ses-details', ${currentSESId})">← Назад</button>
            <h2 style="margin-bottom:10px;">${eszInfo.name}</h2>
            <div class="card" style="cursor:default; margin-bottom:15px;">
                <p><strong>Статус:</strong> <span class="badge ${status.class}">${status.label}</span></p>
                <p><strong>Объект:</strong> ${sesInfo.name}</p>
                <p><strong>Инв. №:</strong> ${item.invNumber}</p>
                <p><strong>Место:</strong> ${item.location}</p>
                <p><strong>Последний осмотр:</strong> ${item.lastInspect || 'Не проводился'}</p>
                <p><strong>Периодичность осмотра:</strong> ${eszInfo.inspect ? `каждые ${eszInfo.inspect} мес.` : 'Не установлена'}</p>
                <p><strong>Периодичность испытаний:</strong> ${eszInfo.test ? `каждые ${eszInfo.test} мес.` : 'Не проводятся'}</p>
            </div>
            
            <div class="qr-code-display">
                <h3 style="margin-bottom:10px;">🔲 QR-код средства</h3>
                <div id="qr-code-container"></div>
                <p>Распечатайте и наклейте на средство</p>
            </div>
            
            <button class="btn btn-success" onclick="showInspectionForm('${item.id}')">📝 Провести осмотр</button>
            <button class="btn btn-danger" style="margin-top:10px;" onclick="deleteItem('${item.id}')">🗑️ Удалить из учёта</button>
            
            <div class="section-title">📋 Журнал осмотров (${history.length})</div>
            <div class="history-list">${historyHtml}</div>
        `;
        container.innerHTML = html;
        
        // Генерируем QR-код после отрисовки
        setTimeout(() => generateQRCode(item.id), 100);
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
                    <label>ФИО inspecting (осмотревшего)</label>
                    <input type="text" name="inspector" placeholder="Иванов И.И." required>
                </div>
                <div class="form-group">
                    <label>Результат осмотра</label>
                    <select name="result" required>
                        <option value="Годен">Годен</option>
                        <option value="Не годен">Не годен</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-success">Сохранить</button>
            </form>
        `;
    }
    else if (screenName === 'esz-catalog') {
        navButtons[1].classList.add('active');
        let html = '<h2 style="margin-bottom:15px;">Справочник ЭЗС (36 позиций)</h2>';
        html += `<input type="text" placeholder="🔍 Поиск..." style="width:100%; padding:10px; margin-bottom:15px; border:1px solid #e5e7eb; border-radius:6px;" oninput="filterESZ(this.value)">`;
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
    else if (screenName === 'reports') {
        navButtons[2].classList.add('active');
        const inventory = getInventory();
        const total = inventory.length;
        const expired = inventory.filter(i => getItemStatus(i).code === 'expired').length;
        const soon = inventory.filter(i => getItemStatus(i).code === 'soon').length;
        const ok = inventory.filter(i => getItemStatus(i).code === 'ok').length;
        const unknown = inventory.filter(i => getItemStatus(i).code === 'unknown').length;
        
        let html = `
            <h2 style="margin-bottom:15px;">📊 Сводная отчётность</h2>
            <div class="card" style="cursor:default;">
                <h3>Общая статистика</h3>
                <p><strong>Всего ЭЗС:</strong> ${total}</p>
                <p><span class="badge badge-ok">Годен: ${ok}</span></p>
                <p><span class="badge badge-warn">Скоро истекает: ${soon}</span></p>
                <p><span class="badge badge-danger">Просрочено: ${expired}</span></p>
                <p><span class="badge badge-info">Нет данных: ${unknown}</span></p>
            </div>
            <div class="section-title">СЭС с просроченными ЭЗС</div>
        `;
        const sesWithExpired = spravochnikSES.map(ses => {
            const sesItems = inventory.filter(i => i.sesId === ses.id);
            const expCount = sesItems.filter(i => getItemStatus(i).code === 'expired').length;
            return { ...ses, total: sesItems.length, expired: expCount };
        }).filter(s => s.expired > 0);
        
        if (sesWithExpired.length === 0) {
            html += `<div class="card" style="cursor:default;"><p>✅ Просроченных ЭЗС не обнаружено!</p></div>`;
        } else {
            sesWithExpired.forEach(ses => {
                html += `
                    <div class="card" onclick="showSESDetails(${ses.id})">
                        <h3>${ses.name}</h3>
                        <p><strong>Ответственный:</strong> ${ses.responsible}</p>
                        <p><span class="badge badge-danger">Просрочено: ${ses.expired} из ${ses.total}</span></p>
                    </div>
                `;
            });
        }
        container.innerHTML = html;
    }
    else if (screenName === 'settings') {
        navButtons[3].classList.add('active');
        const inventory = getInventory();
        const lastBackup = localStorage.getItem('esz_last_backup') || 'Не создавалась';
        let html = `
            <h2 style="margin-bottom:15px;">⚙️ Настройки</h2>
            <div class="card" style="cursor:default;">
                <h3>📦 Резервное копирование</h3>
                <p><strong>Записей в базе:</strong> ${inventory.length}</p>
                <p><strong>Последний бэкап:</strong> ${lastBackup}</p>
                <button class="btn btn-success" onclick="doExport()">💾 Создать резервную копию</button>
                <button class="btn btn-secondary" onclick="doImport()">📂 Восстановить из файла</button>
            </div>
            <div class="card" style="cursor:default;">
                <h3>⚠️ Опасная зона</h3>
                <button class="btn btn-danger" onclick="clearAllData()">🗑️ Удалить все данные</button>
            </div>
            <div class="card" style="cursor:default;">
                <h3>ℹ️ О приложении</h3>
                <p><strong>Версия:</strong> 2.0 (Этап 6)</p>
                <p><strong>Дата сборки:</strong> 15.12.2026</p>
            </div>
        `;
        container.innerHTML = html;
    }
}

function doExport() {
    exportData();
    localStorage.setItem('esz_last_backup', new Date().toLocaleString('ru-RU'));
}
function doImport() { importData(); }

// ==========================================
// 9. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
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
    if (confirm('Удалить эту запись из учёта?')) {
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
    alert('✅ ЭЗС добавлено!');
    showScreen('ses-details', sesId);
}

function handleInspection(event, itemId) {
    event.preventDefault();
    const formData = new FormData(event.target);
    updateInspection(itemId, formData.get('date'), formData.get('result'), formData.get('inspector'));
    alert('✅ Результат осмотра сохранён!');
    showScreen('item-details', itemId);
}

// ==========================================
// 10. ИНИЦИАЛИЗАЦИЯ
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    showScreen('ses-list');
    // Проверяем просрочки при каждом запуске
    setTimeout(checkAndShowNotifications, 500);
});
