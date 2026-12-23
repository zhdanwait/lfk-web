// ===== Данные =====
const START_DATE = new Date(2026, 11, 20); // 20 декабря 2026, локальная полночь

const PLAN = {
  1: { goal: 'Возврат мобильности, ходьба с постепенной прибавкой',
       blocks: {
         'УТРО — мобильность и замер': [
           { name: 'Тест «колено к стене» — замер', vol: '2–3 попытки, в лист «Замеры»', target: 3 },
           { name: 'Растяжка икроножной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Растяжка камбаловидной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Мобилизация голеностопа с ремнём', vol: '10–15 плавных движений', target: 15 },
           { name: 'Перекат стопы на валике/бутылке', vol: '2 мин', target: 2 },
           { name: 'Подъёмы на носки сидя', vol: '3 × 15', target: 45 },
         ],
         'ДЕНЬ — ходьба и силовая работа': [
           { name: 'Ходьба с опорой по необходимости', vol: '15→25 мин: 15,15,20,20,25,25; перекат «пятка–носок»', target: 15 },
           { name: 'Перенос веса на левую у опоры', vol: '5 × 15 с', target: 5 },
           { name: 'Полуприседы (45–60°)', vol: '2 × 10', target: 20 },
           { name: 'Шаги на ступеньку 10–15 см с опорой', vol: '2 × 10', target: 20 },
         ],
         'ВЕЧЕР — восстановление': [
           { name: 'Подъём прямой ноги лёжа', vol: '3 × 10–15 на каждую ногу', target: 30 },
           { name: 'Изометрия стопы в 4 направлениях', vol: '10 × 5–7 с, ~50%', target: 10 },
           { name: 'Растяжка с полотенцем, прямое колено', vol: '3 × 30 с', target: 3 },
           { name: 'Растяжка с полотенцем, согнутое колено', vol: '3 × 30 с', target: 3 },
         ],
       }},
  2: { goal: 'Полная опора, восстановление переката через стопу',
       blocks: {
         'УТРО — мобильность и замер': [
           { name: 'Тест «колено к стене» — замер', vol: '2–3 попытки, в лист «Замеры»', target: 3 },
           { name: 'Растяжка икроножной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Растяжка камбаловидной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Мобилизация голеностопа с ремнём', vol: '10–15 плавных движений', target: 15 },
           { name: 'Перекат стопы на валике/бутылке', vol: '2 мин', target: 2 },
           { name: 'Подъёмы на носки сидя с грузом', vol: '3 × 15, груз (книги) на коленях', target: 45 },
         ],
         'ДЕНЬ — ходьба и силовая работа': [
           { name: 'Ходьба (костыли — только для улицы)', vol: '25→35 мин: 25,25,30,30,35,35', target: 25 },
           { name: 'Перенос веса на левую без опоры', vol: '5 × 15 с', target: 5 },
           { name: 'Полуприседы', vol: '3 × 10', target: 30 },
           { name: 'Шаги на ступеньку без опоры', vol: '3 × 10', target: 30 },
           { name: 'Баланс на левой ноге', vol: '3 × 15 с, сначала у опоры, потом без', target: 3 },
         ],
         'ВЕЧЕР — восстановление': [
           { name: 'Подъём прямой ноги лёжа', vol: '3 × 10–15 на каждую ногу', target: 30 },
           { name: 'Изометрия стопы в 4 направлениях', vol: '10 × 5–7 с, ~50%', target: 10 },
           { name: 'Растяжка с полотенцем, прямое колено', vol: '3 × 30 с', target: 3 },
           { name: 'Растяжка с полотенцем, согнутое колено', vol: '3 × 30 с', target: 3 },
         ],
       }},
  3: { goal: 'Сила двух ног, ходьба до 45 мин',
       blocks: {
         'УТРО — мобильность и замер': [
           { name: 'Тест «колено к стене» — замер', vol: '2–3 попытки, в лист «Замеры»', target: 3 },
           { name: 'Растяжка икроножной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Растяжка камбаловидной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Мобилизация голеностопа с ремнём', vol: '15 плавных движений', target: 15 },
           { name: 'Перекат стопы на валике/бутылке', vol: '2 мин', target: 2 },
           { name: 'Подъёмы на носки сидя с грузом', vol: '3 × 15', target: 45 },
         ],
         'ДЕНЬ — ходьба и силовая работа': [
           { name: 'Ходьба без опоры', vol: '35→45 мин: 35,35,40,40,45,45', target: 35 },
           { name: 'Полуприседы', vol: '3 × 12', target: 36 },
           { name: 'Подъёмы на носки стоя на двух ногах', vol: '3 × 15', target: 45 },
           { name: 'Подъёмы на пятки стоя (носки на себя)', vol: '3 × 15', target: 45 },
           { name: 'Шаги на ступеньку без опоры', vol: '3 × 12', target: 36 },
           { name: 'Баланс на левой ноге', vol: '3 × 20 с, глаза закрыты', target: 3 },
         ],
         'ВЕЧЕР — восстановление': [
           { name: 'Подъём прямой ноги лёжа', vol: '3 × 10–15 на каждую ногу', target: 30 },
           { name: 'Изометрия стопы в 4 направлениях', vol: '10 × 5–7 с, ~50%', target: 10 },
           { name: 'Растяжка с полотенцем, прямое колено', vol: '3 × 30 с', target: 3 },
           { name: 'Растяжка с полотенцем, согнутое колено', vol: '3 × 30 с', target: 3 },
         ],
       }},
  4: { goal: 'Односторонняя сила, баланс, выравнивание походки',
       blocks: {
         'УТРО — мобильность и замер': [
           { name: 'Тест «колено к стене» — замер', vol: '2–3 попытки, в лист «Замеры»', target: 3 },
           { name: 'Растяжка икроножной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Растяжка камбаловидной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Мобилизация голеностопа с ремнём', vol: '15 плавных движений', target: 15 },
           { name: 'Перекат стопы на валике/бутылке', vol: '2 мин', target: 2 },
           { name: 'Подъёмы на носки сидя с грузом', vol: '3 × 15', target: 45 },
         ],
         'ДЕНЬ — ходьба и силовая работа': [
           { name: 'Ходьба обычным темпом', vol: '45–60 мин; таз ровный, перекат до конца', target: 45 },
           { name: 'Подъёмы на носки на левой (проба, у опоры)', vol: '2 × 10', target: 20 },
           { name: 'Выпады назад', vol: '2 × 10 на каждую ногу', target: 20 },
           { name: 'Полуприседы', vol: '3 × 15', target: 45 },
           { name: 'Баланс на подушке', vol: '3 × 20 с', target: 3 },
           { name: 'Ходьба спиной и боком', vol: '2 × 20 шагов', target: 40 },
         ],
         'ВЕЧЕР — восстановление': [
           { name: 'Подъём прямой ноги лёжа', vol: '3 × 10–15 на каждую ногу', target: 30 },
           { name: 'Изометрия стопы в 4 направлениях', vol: '10 × 5–7 с, ~50%', target: 10 },
           { name: 'Растяжка с полотенцем, прямое колено', vol: '3 × 30 с', target: 3 },
           { name: 'Растяжка с полотенцем, согнутое колено', vol: '3 × 30 с', target: 3 },
         ],
       }},
  5: { goal: 'Выносливость, скорость, функциональная работа',
       blocks: {
         'УТРО — мобильность и замер': [
           { name: 'Тест «колено к стене» — замер', vol: '2–3 попытки, в лист «Замеры»', target: 3 },
           { name: 'Растяжка икроножной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Растяжка камбаловидной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Мобилизация голеностопа с ремнём', vol: '15 плавных движений', target: 15 },
           { name: 'Перекат стопы на валике/бутылке', vol: '2 мин', target: 2 },
           { name: 'Подъёмы на носки сидя с грузом', vol: '3 × 15', target: 45 },
         ],
         'ДЕНЬ — ходьба и силовая работа': [
           { name: 'Быстрая ходьба', vol: '40–60 мин, темп выше комфортного, без хромоты', target: 40 },
           { name: 'Подъёмы на носки на одной ноге', vol: '3 × 12', target: 36 },
           { name: 'Выпады вперёд и назад', vol: '3 × 10 на каждую', target: 30 },
           { name: 'Шаги на ступеньку 15–20 см', vol: '3 × 10', target: 30 },
           { name: 'Баланс на подушке/платформе', vol: '3 × 30 с', target: 3 },
         ],
         'ВЕЧЕР — восстановление': [
           { name: 'Подъём прямой ноги лёжа', vol: '3 × 10–15 на каждую ногу', target: 30 },
           { name: 'Изометрия стопы в 4 направлениях', vol: '10 × 5–7 с, ~50%', target: 10 },
           { name: 'Растяжка с полотенцем, прямое колено', vol: '3 × 30 с', target: 3 },
           { name: 'Растяжка с полотенцем, согнутое колено', vol: '3 × 30 с', target: 3 },
         ],
       }},
  6: { goal: 'Контрольные тесты готовности к 30.01',
       blocks: {
         'УТРО — мобильность и замер': [
           { name: 'Контрольный замер «колено к стене»', vol: 'цель 8–10 см, в лист «Замеры»', target: 3 },
           { name: 'Растяжка икроножной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Растяжка камбаловидной у стены', vol: '3 × 45–60 с', target: 3 },
           { name: 'Мобилизация голеностопа с ремнём', vol: '15 плавных движений', target: 15 },
           { name: 'Перекат стопы на валике/бутылке', vol: '2 мин', target: 2 },
           { name: 'Подъёмы на носки сидя с грузом', vol: '3 × 15', target: 45 },
         ],
         'ДЕНЬ — ходьба и силовая работа': [
           { name: 'Контроль: замер «колено к стене»', vol: 'цель 8–10 см — зафиксировать 29.01', target: 3 },
           { name: 'Контроль: подъёмы на носки на левой', vol: 'цель 3 × 15 без боли', target: 45 },
           { name: 'Контроль: баланс на левой с закрытыми глазами', vol: 'цель 30 с', target: 3 },
           { name: 'Контроль: ходьба 30 мин', vol: 'без боли и хромоты — 28–29.01', target: 30 },
           { name: 'Поддержание между тестами', vol: 'быстрая ходьба 30–40 мин', target: 30 },
         ],
         'ВЕЧЕР — восстановление': [
           { name: 'Подъём прямой ноги лёжа', vol: '3 × 10–15 на каждую ногу', target: 30 },
           { name: 'Изометрия стопы в 4 направлениях', vol: '10 × 5–7 с, ~50%', target: 10 },
           { name: 'Растяжка с полотенцем, прямое колено', vol: '3 × 30 с', target: 3 },
           { name: 'Растяжка с полотенцем, согнутое колено', vol: '3 × 30 с', target: 3 },
         ],
       }},
};

// ===== Хранилище =====
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
};

// ===== Утилиты =====
const weekNumber = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const start = new Date(START_DATE);
  start.setHours(0, 0, 0, 0);
  const diffDays = Math.floor((d - start) / 86400000);
  return Math.floor(diffDays / 7) + 1;
};

const fmtDate = (d) => d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });

// ЛОКАЛЬНЫЙ ключ даты — без UTC-сдвига
const dateKeyOf = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const todayKey = () => dateKeyOf(new Date());

function blockEmoji(name) {
  if (name.startsWith('УТРО')) return '🌅 ';
  if (name.startsWith('ДЕНЬ')) return '☀️ ';
  if (name.startsWith('ВЕЧЕР')) return '🌙 ';
  return '';
}

// ===== Трекер курения =====
const SMOKING_START = new Date(2026, 11, 23); // 23.12.2026
const SMOKING_END   = new Date(2027, 0, 30);  // 30.01.2027

// ===== Трекер курения =====
function buildSmokingPlan() {
  const plan = [];
  const add = (startDate, days, stage, target) => {
    for (let i = 0; i < days; i++) {
      const d = new Date(startDate);
      d.setDate(d.getDate() + i);
      plan.push({ date: dateKeyOf(d), stage, target });
    }
  };
  add(new Date(2026, 11, 23), 7, 'Адаптация', null);       // 23–29.12
  add(new Date(2026, 11, 30), 3, 'Снижение −2', 12);        // 30.12–01.01
  add(new Date(2027, 0, 2),  3, 'Снижение −2', 10);        // 02–04.01
  add(new Date(2027, 0, 5),  3, 'Снижение −2', 8);         // 05–07.01
  add(new Date(2027, 0, 8),  3, 'Снижение −2', 6);         // 08–10.01
  add(new Date(2027, 0, 11), 3, 'Дожим', 5);               // 11–13.01
  add(new Date(2027, 0, 14), 3, 'Дожим', 4);               // 14–16.01
  add(new Date(2027, 0, 17), 3, 'Дожим', 3);               // 17–19.01
  add(new Date(2027, 0, 20), 3, 'Дожим', 2);               // 20–22.01
  add(new Date(2027, 0, 23), 3, 'Последний стик', 1);      // 23–25.01
  add(new Date(2027, 0, 26), 5, 'НОЛЬ', 0);                // 26–30.01
  return plan;
}
const SMOKING_PLAN = buildSmokingPlan();

// ===== Вкладка «Сегодня» =====
let currentDate = new Date();

function setViewDate(dateStr) {
  if (!dateStr) return;
  const [y, m, d] = dateStr.split('-').map(Number);
  currentDate = new Date(y, m - 1, d);
  renderToday();
}

function changeDay(delta) {
  currentDate.setDate(currentDate.getDate() + delta);
  renderToday();
}

function renderToday() {
  const viewDate = new Date(currentDate);
  const wk = weekNumber(viewDate);
  const el = document.getElementById('tab-today');
  const isToday = dateKeyOf(viewDate) === todayKey();
  const dateStr = dateKeyOf(viewDate);

  const navHtml = `
    <div class="day-nav">
      <button onclick="changeDay(-1)">←</button>
      <input type="date" class="day-picker" value="${dateStr}"
             onchange="setViewDate(this.value)">
      <button onclick="changeDay(1)">→</button>
    </div>
    ${isToday ? '' : '<div class="day-hint">Вы смотрите не сегодняшний день</div>'}
  `;

  if (wk < 1 || wk > 6) {
    el.innerHTML = `${navHtml}
      <div class="week-header"><h2>Вне плана</h2>
        <p>План рассчитан на 20.12.2026 – 30.01.2027.</p></div>`;
    return;
  }

  const plan = PLAN[wk];
  const log = store.get('logs', {});
  const dayLog = log[dateStr] || { done: {} };

  let html = `${navHtml}
    <div class="week-header"><h2>Неделя ${wk}</h2><p>Цель: ${plan.goal}</p></div>`;

  for (const [blockName, exercises] of Object.entries(plan.blocks)) {
    html += `<div class="block"><h3>${blockEmoji(blockName)}${blockName}</h3>`;
    exercises.forEach((ex, idx) => {
      const key = `${wk}_${blockName}_${idx}`;
      const done = dayLog.done?.[key] ?? '';
      const pct = ex.target > 0 ? Math.min(100, Math.round((done / ex.target) * 100)) : 0;
      const cls = done === '' ? '' : pct >= 100 ? 'done-full' : pct > 0 ? 'done-part' : '';
      html += `
        <div class="exercise ${cls}">
          <div class="name">
            ${ex.name}
            <div class="vol">${ex.vol}</div>
          </div>
          <div class="done-group">
            <input type="number" class="done-input" min="0" max="${ex.target}"
              value="${done}" placeholder="0"
              data-key="${key}" data-target="${ex.target}">
            <div class="done-target">/ ${ex.target}</div>
          </div>
        </div>`;
    });
    html += `</div>`;
  }
  el.innerHTML = html;

  el.querySelectorAll('.done-input').forEach(inp => {
    inp.addEventListener('change', () => {
      const key = inp.dataset.key;
      const val = inp.value === '' ? '' : Math.max(0, Math.min(+inp.dataset.target, +inp.value));
      const logs = store.get('logs', {});
      const day = logs[dateStr] || { done: {} };
      day.done = day.done || {};
      if (val === '' || val === 0) delete day.done[key];
      else day.done[key] = val;
      logs[dateStr] = day;
      store.set('logs', logs);
      renderToday();
    });
  });
}

// ===== Вкладка «Замеры» =====
let editingDate = null;

function renderLog() {
  const el = document.getElementById('tab-log');
  const logs = store.get('logs', {});
  const keys = Object.keys(logs).sort().reverse().slice(0, 30);

  const edit = editingDate ? logs[editingDate] || {} : {};

  let historyHtml = keys.map(k => {
    const d = logs[k];
    const flags = [];
    if (d.pain === 3) flags.push('боль 3');
    if (d.swellingAM >= 2) flags.push('отёк утро ≥2');
    if (d.swellingPM >= 2) flags.push('отёк вечер ≥2');
    return `<div class="history-item">
      <div class="date">${fmtDate(new Date(k + 'T00:00:00'))}
        <button onclick="editLog('${k}')" style="float:right; border:none; background:none; color:#2F5597; font-size:13px">✎</button>
        <button onclick="deleteLog('${k}')" style="float:right; border:none; background:none; color:#c00; font-size:13px; margin-right:6px">🗑</button>
      </div>
      <div>КС левая: ${d.kneeLeft ?? '—'} см, правая: ${d.kneeRight ?? '—'} см</div>
      <div>Боль: ${d.pain ?? '—'}, отёк утро: ${d.swellingAM ?? '—'}, вечер: ${d.swellingPM ?? '—'}</div>
      <div>Минут на ногах: ${d.minutes ?? '—'}</div>
      ${flags.length ? `<div style="color:#c00">⚠ ${flags.join(', ')}</div>` : ''}
      ${d.note ? `<div>${d.note}</div>` : ''}
    </div>`;
  }).join('') || '<p>Пока нет записей.</p>';

  el.innerHTML = `
    <form id="log-form">
      <label>Дата</label>
      <input type="date" name="date" value="${editingDate || todayKey()}" ${editingDate ? 'readonly' : ''}>
      <label>Колено к стене — левая, см</label>
      <input type="number" step="0.5" name="kneeLeft" value="${edit.kneeLeft ?? ''}">
      <label>Колено к стене — правая, см</label>
      <input type="number" step="0.5" name="kneeRight" value="${edit.kneeRight ?? ''}">
      <label>Боль при ходьбе (0–3)</label>
      <select name="pain">
        ${[ '', 0, 1, 2, 3 ].map(v => `<option value="${v}" ${edit.pain == v && v !== '' ? 'selected' : ''}>${v === '' ? '—' : v}</option>`).join('')}
      </select>
      <label>Отёк утром (0–3)</label>
      <select name="swellingAM">
        ${[ '', 0, 1, 2, 3 ].map(v => `<option value="${v}" ${edit.swellingAM == v && v !== '' ? 'selected' : ''}>${v === '' ? '—' : v}</option>`).join('')}
      </select>
      <label>Отёк вечером (0–3)</label>
      <select name="swellingPM">
        ${[ '', 0, 1, 2, 3 ].map(v => `<option value="${v}" ${edit.swellingPM == v && v !== '' ? 'selected' : ''}>${v === '' ? '—' : v}</option>`).join('')}
      </select>
      <label>Минут на ногах</label>
      <input type="number" name="minutes" value="${edit.minutes ?? ''}">
      <label>Комментарий</label>
      <textarea name="note" rows="2">${edit.note || ''}</textarea>
      <button type="submit">${editingDate ? 'Сохранить изменения' : 'Сохранить'}</button>
      ${editingDate ? '<button type="button" onclick="cancelEdit()" style="margin-top:8px; width:100%; padding:12px; background:#eee; border:none; border-radius:8px">Отмена</button>' : ''}
    </form>
    <h3 style="margin-top:20px">История</h3>
    ${historyHtml}
    <div style="margin-top:16px; display:flex; gap:8px; flex-wrap:wrap">
      <button onclick="exportData()" style="flex:1; padding:12px; background:#2F5597; color:white; border:none; border-radius:8px">Экспорт JSON</button>
      <label style="flex:1; padding:12px; background:#fff; border:1px solid #ccc; border-radius:8px; text-align:center">
        Импорт
        <input type="file" accept=".json" onchange="importData(this.files[0])" style="display:none">
      </label>
    </div>
  `;

  el.querySelector('#log-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const dateKey = editingDate || fd.get('date');
    const logs = store.get('logs', {});
    logs[dateKey] = {
      ...(logs[dateKey] || {}),
      kneeLeft: fd.get('kneeLeft') ? +fd.get('kneeLeft') : null,
      kneeRight: fd.get('kneeRight') ? +fd.get('kneeRight') : null,
      pain: fd.get('pain') !== '' ? +fd.get('pain') : null,
      swellingAM: fd.get('swellingAM') !== '' ? +fd.get('swellingAM') : null,
      swellingPM: fd.get('swellingPM') !== '' ? +fd.get('swellingPM') : null,
      minutes: fd.get('minutes') ? +fd.get('minutes') : null,
      note: fd.get('note') || ''
    };
    store.set('logs', logs);
    editingDate = null;
    renderLog();
  });
}

function editLog(dateKey) {
  editingDate = dateKey;
  renderLog();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEdit() {
  editingDate = null;
  renderLog();
}

function deleteLog(dateKey) {
  if (!confirm(`Удалить запись за ${fmtDate(new Date(dateKey + 'T00:00:00'))}?`)) return;
  const logs = store.get('logs', {});
  delete logs[dateKey];
  store.set('logs', logs);
  if (editingDate === dateKey) editingDate = null;
  renderLog();
}

// ===== Вкладка «Прогресс» =====
function renderProgress() {
  const el = document.getElementById('tab-progress');
  const logs = store.get('logs', {});
  const dates = Object.keys(logs).sort();

  // --- кольцо 1: колено к стене ---
  const first = dates.find(k => logs[k].kneeLeft != null);
  const last = [...dates].reverse().find(k => logs[k].kneeLeft != null);
  const startVal = first ? logs[first].kneeLeft : null;
  const lastVal = last ? logs[last].kneeLeft : null;
  const progress = (startVal && lastVal && 8 > startVal)
    ? Math.min(100, (lastVal - startVal) / (8 - startVal) * 100) : 0;
  const pct = Math.round(progress);

  const R = 54, C = 2 * Math.PI * R;
  const offset1 = C * (1 - progress / 100);

  // --- кольцо 2: объём за сегодня ---
  const todayDone = logs[todayKey()]?.done || {};
  const wk = weekNumber(new Date());
  let todaySum = 0, todayTarget = 0;
  if (PLAN[wk]) {
    for (const [blockName, exercises] of Object.entries(PLAN[wk].blocks)) {
      exercises.forEach((ex, idx) => {
        const key = `${wk}_${blockName}_${idx}`;
        todayTarget += ex.target;
        todaySum += Number(todayDone[key]) || 0;
      });
    }
  }
  const volPct = todayTarget > 0 ? Math.min(100, Math.round(todaySum / todayTarget * 100)) : 0;
  const offset2 = C * (1 - volPct / 100);

  let weekSum = 0;
  dates.forEach(k => {
    if (weekNumber(new Date(k + 'T00:00:00')) === wk) {
      const d = logs[k]?.done || {};
      for (const v of Object.values(d)) weekSum += Number(v) || 0;
    }
  });

  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
  let redDays = 0;
  dates.forEach(k => {
    if (new Date(k + 'T00:00:00') >= weekAgo) {
      const d = logs[k];
      if (d.pain === 3 || d.swellingAM >= 2) redDays++;
    }
  });

  // --- дневной отчёт за весь период ---
  const REPORT_START = new Date(2026, 11, 20);
  const REPORT_END = new Date(2027, 0, 30);
  const dayNames = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const today = new Date(); today.setHours(0, 0, 0, 0);

  let reportRows = '';
  let totalDays = 0, closedDays = 0, partialDays = 0, emptyDays = 0, totalDone = 0, totalTarget = 0;

  for (let d = new Date(REPORT_START); d <= REPORT_END; d.setDate(d.getDate() + 1)) {
    const key = dateKeyOf(d);
    const dayWk = weekNumber(d);
    const plan = PLAN[dayWk];
    if (!plan) continue;

    let done = 0, target = 0;
    for (const [blockName, exercises] of Object.entries(plan.blocks)) {
      exercises.forEach((ex, idx) => {
        target += ex.target;
        done += Number(logs[key]?.done?.[`${dayWk}_${blockName}_${idx}`]) || 0;
      });
    }

    const dayPct = target > 0 ? Math.min(100, Math.round(done / target * 100)) : 0;
    let status, statusClass;
    if (dayPct >= 100) { status = '✓ Закрыт'; statusClass = 'rep-full'; closedDays++; }
    else if (dayPct > 0) { status = '◐ Частично'; statusClass = 'rep-part'; partialDays++; }
    else { status = '— Пусто'; statusClass = 'rep-empty'; emptyDays++; }

    const isFuture = d > today;
    const isToday = dateKeyOf(d) === todayKey();
    const rowClass = isToday ? 'rep-today' : (isFuture ? 'rep-future' : '');

    totalDays++;
    totalDone += done;
    totalTarget += target;

    reportRows += `
      <tr class="${rowClass}">
        <td>${fmtDate(d)}${isToday ? ' <span class="rep-badge">сегодня</span>' : ''}</td>
        <td>${dayNames[d.getDay()]}</td>
        <td>${dayWk}</td>
        <td>${done} / ${target}</td>
        <td>
          <div class="rep-bar"><div style="width:${dayPct}%" class="rep-bar-fill"></div></div>
          <span class="rep-pct">${dayPct}%</span>
        </td>
        <td class="${statusClass}">${status}</td>
      </tr>`;
  }

  const overallPct = totalTarget > 0 ? Math.round(totalDone / totalTarget * 100) : 0;

  el.innerHTML = `
    <div class="progress-card progress-ring-card">
      <svg class="progress-ring" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="${R}" class="ring-bg"/>
        <circle cx="70" cy="70" r="${R}" class="ring-fg"
          stroke-dasharray="${C}" stroke-dashoffset="${offset1}"
          transform="rotate(-90 70 70)"/>
        <text x="70" y="70" class="ring-text" text-anchor="middle" dominant-baseline="central">${pct}%</text>
      </svg>
      <div class="ring-meta">
        <div><strong>Колено к стене</strong></div>
        <div>Последний: ${lastVal ?? '—'} см</div>
        <div>Старт: ${startVal ?? '—'} см</div>
        <div>Цель: 8 см</div>
      </div>
    </div>

    <div class="progress-card progress-ring-card">
      <svg class="progress-ring" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="${R}" class="ring-bg"/>
        <circle cx="70" cy="70" r="${R}" class="ring-fg ring-fg-vol"
          stroke-dasharray="${C}" stroke-dashoffset="${offset2}"
          transform="rotate(-90 70 70)"/>
        <text x="70" y="70" class="ring-text" text-anchor="middle" dominant-baseline="central">${volPct}%</text>
      </svg>
      <div class="ring-meta">
        <div><strong>Объём за сегодня</strong></div>
        <div>Сделано: ${todaySum} / ${todayTarget}</div>
        <div>За неделю: ${weekSum}</div>
      </div>
    </div>

    <div class="progress-card">
      <strong>📅 Отчёт по дням (20.12.2026 – 30.01.2027)</strong>
      <div style="display:flex; gap:12px; flex-wrap:wrap; font-size:13px; margin:10px 0">
        <span>Всего дней: <strong>${totalDays}</strong></span>
        <span>✅ Закрыто: <strong>${closedDays}</strong></span>
        <span>◐ Частично: <strong>${partialDays}</strong></span>
        <span>— Пусто: <strong>${emptyDays}</strong></span>
        <span>📊 Общий прогресс: <strong>${overallPct}%</strong></span>
      </div>
      <div style="overflow-x:auto; margin-top:8px">
        <table class="rep-table">
          <thead>
            <tr>
              <th>Дата</th><th>День</th><th>Нед.</th><th>Сделано / Цель</th><th>%</th><th>Статус</th>
            </tr>
          </thead>
          <tbody>${reportRows}</tbody>
        </table>
      </div>
    </div>

    <div class="progress-card ${redDays ? 'flag-bad' : 'flag-ok'}">
      <strong>Красные флаги за 7 дней:</strong> ${redDays}
      <div>${redDays ? '⚠ К врачу' : '✓ Норма'}</div>
    </div>
    <div class="progress-card">
      <strong>Контрольные точки 29–30.01</strong>
      <div>${lastVal >= 8 ? '✓' : '○'} Колено к стене 8–10 см</div>
      <div>○ Носки на левой 3×15 без боли</div>
      <div>○ Баланс 30 с с закрытыми глазами</div>
      <div>○ Ходьба 30 мин без боли</div>
    </div>
  `;
}

// ===== Вкладка «Курение» =====
function renderSmoking() {
  const el = document.getElementById('tab-smoking');
  const data = store.get('smoking', {});
  const today = todayKey();
  const todayPlan = SMOKING_PLAN.find(p => p.date === today);

  // --- верхняя сводка ---
  const todayRec = data[today] || {};
  const todayFact = todayRec.fact || '';
  const todayCount = todayRec.count ?? '';
  const todayNote = todayRec.note || '';

  let summaryHtml = '';
  if (todayPlan) {
    summaryHtml = `
      <div class="smoke-card">
        <div class="smoke-head">
          <strong>Сегодня · ${todayPlan.stage}</strong>
          <span class="smoke-target">${todayPlan.target === null ? 'фиксируй фактическое' : 'цель ' + todayPlan.target}</span>
        </div>
        <form id="smoke-form" class="smoke-form">
          <label>Факт дня</label>
          <div class="smoke-fact-group">
            <button type="button" data-fact="✓" class="${todayFact==='✓'?'active-ok':''}">✓ По плану</button>
            <button type="button" data-fact="~" class="${todayFact==='~'?'active-part':''}">~ Частично</button>
            <button type="button" data-fact="✗" class="${todayFact==='✗'?'active-fail':''}">✗ Срыв</button>
          </div>
          <label>Сколько выкурил (стиков)</label>
          <input type="number" name="count" min="0" value="${todayCount}" placeholder="0">
          <label>Заметки</label>
          <textarea name="note" rows="2">${todayNote}</textarea>
          <button type="submit">Сохранить</button>
        </form>
      </div>`;
  } else {
    summaryHtml = `<div class="smoke-card"><em>Сегодня вне периода трекера (23.12.2026 – 30.01.2027).</em></div>`;
  }

  // --- отчёт по дням ---
  let rows = '';
  SMOKING_PLAN.forEach(p => {
    const rec = data[p.date] || {};
    const fact = rec.fact || '';
    const count = rec.count ?? '';
    const cls = fact === '✓' ? 'rep-full' : fact === '~' ? 'rep-part' : fact === '✗' ? 'rep-empty' : '';
    const factLabel = fact === '✓' ? '✓ По плану' : fact === '~' ? '~ Частично' : fact === '✗' ? '✗ Срыв' : '—';
    const isToday = p.date === today;
    rows += `
      <tr class="${isToday ? 'rep-today' : ''}">
        <td>${fmtDate(new Date(p.date + 'T00:00:00'))}</td>
        <td>${p.stage}</td>
        <td>${p.target === null ? '—' : p.target}</td>
        <td>${count === '' ? '—' : count}</td>
        <td class="${cls}">${factLabel}</td>
        <td>${rec.note || ''}</td>
      </tr>`;
  });

  el.innerHTML = `
    ${summaryHtml}
    <div class="progress-card">
      <strong>📅 Дневник (23.12.2026 – 30.01.2027)</strong>
      <div style="overflow-x:auto; margin-top:8px">
        <table class="rep-table">
          <thead><tr><th>Дата</th><th>Этап</th><th>Цель</th><th>Факт</th><th>Статус</th><th>Заметки</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
    <div class="progress-card">
      <strong>Памятка</strong>
      <ul style="margin:8px 0 0; padding-left:18px; font-size:13px; line-height:1.6">
        <li>Не носить айкос в кармане — держать в сумке.</li>
        <li>Не курить вейп «иногда» — двойное использование ломает план.</li>
        <li>Алкоголь — главный враг первой недели.</li>
        <li>Тяга живёт 3–5 минут и проходит сама.</li>
        <li>Кашель с мокротой — норма восстановления слизистой.</li>
        <li>8-800-200-0-200 — бесплатная помощь в отказе от табака.</li>
      </ul>
    </div>
  `;

  // обработчики формы
  const form = el.querySelector('#smoke-form');
  if (form) {
    const factButtons = form.querySelectorAll('.smoke-fact-group button');
    factButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        factButtons.forEach(b => {
          b.classList.remove('active-ok', 'active-part', 'active-fail');
        });
        const f = btn.dataset.fact;
        btn.classList.add(f === '✓' ? 'active-ok' : f === '~' ? 'active-part' : 'active-fail');
        form.dataset.fact = f;
      });
    });
    if (todayFact) form.dataset.fact = todayFact;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const data = store.get('smoking', {});
      const rec = data[today] || {};
      rec.fact = form.dataset.fact || '';
      rec.count = fd.get('count') !== '' ? +fd.get('count') : null;
      rec.note = fd.get('note') || '';
      data[today] = rec;
      store.set('smoking', data);
      renderSmoking();
    });
  }
}

// ===== Навигация =====
function showTab(name) {
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  ['today', 'log', 'progress', 'smoking'].forEach(t => {
    document.getElementById('tab-' + t).hidden = (t !== name);
  });
  if (name === 'today') renderToday();
  if (name === 'log') renderLog();
  if (name === 'progress') renderProgress();
  if (name === 'smoking') renderSmoking();
}

document.querySelectorAll('nav button').forEach(b => {
  b.addEventListener('click', () => showTab(b.dataset.tab));
});

// ===== Экспорт / импорт =====
function exportData() {
  const data = {
    exportedAt: new Date().toISOString(),
    logs: store.get('logs', {}),
    smoking: store.get('smoking', {}),
    lastExport: Date.now()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lfk-backup-${todayKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  store.set('lastExport', Date.now());
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      let imported = 0;
      if (data.logs) {
        store.set('logs', data.logs);
        imported++;
      }
      if (data.smoking) {
        store.set('smoking', data.smoking);
        imported++;
      }
      if (imported === 0) {
        alert('В файле нет данных logs или smoking');
      } else {
        alert('Данные импортированы');
        showTab('today');
      }
    } catch (e) {
      alert('Ошибка импорта: ' + e.message);
    }
  };
  reader.readAsText(file);
}

(function checkExportReminder() {
  const last = store.get('lastExport', 0);
  if (last && Date.now() - last > 7 * 86400000) {
    if (confirm('Прошла неделя с последнего экспорта. Сделать резервную копию?')) {
      exportData();
    }
  }
})();

// ===== Старт =====
document.getElementById('today-date').textContent = fmtDate(new Date());
showTab('today');

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}