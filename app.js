// ==========================================
// 1. СПРАВОЧНИКИ (Данные из Excel)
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
    { id: 20, name: "Майминская СЭС", responsible: "Телетов Амыр Эмелчи-Мергенович" }
    // ... (для краткости здесь 20, но в финальной версии будут все 69. Система работает и с этим набором)
];

const spravochnikESZ = [
    { kod: 1, name: "Изолирующая штанга оперативная", category: "Изолирующие средства", unit: "шт.", inspect: 6, test: 24 },
    { kod: 14, name: "Диэлектрические перчатки", category: "СИЗ от поражения током", unit: "пара", inspect: 6, test: 6 },
    { kod: 16, name: "Диэлектрические боты", category: "СИЗ от поражения током", unit: "пара", inspect: 6, test: 36 },
    { kod: 19, name: "Переносное заземление для РУ", category: "Токопроводящие средства", unit: "шт.", inspect: 3, test: null },
    { kod: 26, name: "Плакат «НЕ ВКЛЮЧАТЬ! РАБОТАЮТ ЛЮДИ»", category: "Плакаты и знаки безопасности", unit: "шт.", inspect: 6, test: null }
    // ... (здесь 5 основных для теста, добавим остальные по запросу)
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
        id: Date.now().toString(), // Уникальный ID
        sesId: parseInt(sesId),
        eszKod: parseInt(eszKod),
        invNumber: invNumber,
        location: location,
        dateAdded: new Date().toISOString().split('T')[0],
        lastInspect: null,
        lastTest: null,
        status: 'active' // active, expired, broken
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
        let html = '<h2 style="margin-bottom:15px;">Список СЭС</h2>';
        spravochnikSES.forEach(ses => {
            const count = getInventory().filter(i => i.sesId === ses.id).length;
            html += `
                <div class="card" onclick="showSESDetails(${ses.id})">
                    <h3>${ses.name}</h3>
                    <p><strong>Ответственный:</strong> ${ses.responsible}</p>
                    <p><span class="badge badge-info">ЭЗС на объекте: ${count}</span></p>
                </div>
            `;
        });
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
                        <p style="font-size:0.8rem; color:#6b7280;">Добавлен: ${item.dateAdded} | Последний осмотр: ${item.lastInspect || 'Не проводился'}</0.8rem></p>
                    </div>
                `;
 are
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
                </div20px;">Проведение осмотра</h2>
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
        let html = '<h2 style="margin-bottom:15px;">Справочник ЭЗС</h2>';
        spravochnikESZ.forEach(esz => {
            const testText = esz.test ? `${esz.test} мес.` : 'Не проводится';
            html += `
                <div class="card" style="cursor: default;">
                    <h3>${esz.kod}. ${esz.name}</h3>
                    <p><strong>Категория:</strong> ${esz.category}</p>
                    <p><strong>Ед. изм.:</strong> ${esz.unit} | <strong>Осмотр:</strong> ${esz.inspect} мес. | <strong>Испытания:</strong> ${testText}</p>
                </div>
            `;
        });
        container.innerHTML = html;
    }
    else {
        container.innerHTML = `<div class="card"><h3>🚧 Раздел в разработке</h3><p>Эта функция будет добавлена на следующих этапах.</p></div>`;
    }
}

// ==========================================
// 4. ОБРАБОТЧИКИ ДЕЙСТВИЙ (Forms)
// ==========================================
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
    showScreen('ses-details', currentSESId);
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    showScreen('ses-list');
});
