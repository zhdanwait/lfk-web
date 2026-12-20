// ===== Данные =====
const START_DATE = new Date('2026-12-20');

// План: 6 недель × блоки × упражнения (упрощённая версия, полный список можно вставить)
const PLAN = {
  1: { goal: 'Возврат мобильности, ходьба с постепенной прибавкой',
       blocks: {
         'УТРО': ['Тест «колено к стене»', 'Растяжка икроножной', 'Растяжка камбаловидной', 'Мобилизация голеностопа', 'Перекат стопы', 'Подъёмы на носки сидя'],
         'ДЕНЬ': ['Ходьба с опорой', 'Перенос веса на левую', 'Полуприседы', 'Шаги на ступеньку', 'Велотренажёр / плавание'],
         'ВЕЧЕР': ['Подъём прямой ноги', 'Изометрия стопы', 'Растяжка с полотенцем (прямое)', 'Растяжка с полотенцем (согнутое)', 'Самомассаж', 'Возвышенное положение']
       }},
  // ... остальные недели по аналогии
};

const WEEK_GOALS = {
  1: 'Возврат мобильности, ходьба с постепенной прибавкой',
  2: 'Полная опора, восстановление переката через стопу',
  3: 'Сила двух ног, ходьба до 45 мин',
  4: 'Односторонняя сила, баланс, выравнивание походки',
  5: 'Выносливость, скорость, функциональная работа',
  6: 'Контрольные тесты готовности к 30.01'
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
  const day = (d.getDay() + 6) % 7; // Пн=0
  d.setDate(d.getDate() - day);
  const start = new Date(START_DATE);
  const sday = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - sday);
  return Math.floor((d - start) / (7 * 86400000)) + 1;
};

const fmtDate = (d) => d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });

const todayKey = () => new Date().toISOString().slice(0, 10);

// ===== Вкладка «Сегодня» =====
function renderToday() {
  const wk = weekNumber(new Date());
  const el = document.getElementById('tab-today');
  if (wk < 1 || wk > 6) {
    el.innerHTML = `<div class="week-header"><h2>Вне плана</h2><p>План рассчитан на 20.12.2026 – 30.01.2027.</p></div>`;
    return;
  }
  const goal = WEEK_GOALS[wk];
  const plan = PLAN[wk] || { blocks: {} };
  const log = store.get('logs', {});
  const dayLog = log[todayKey()] || { checklist: {} };

  let html = `<div class="week-header"><h2>Неделя ${wk}</h2><p>Цель: ${goal}</p></div>`;

  for (const [blockName, exercises] of Object.entries(plan.blocks)) {
    html += `<div class="block"><h3>${blockName}</h3>`;
    exercises.forEach((name, idx) => {
      const key = `${wk}_${blockName}_${idx}`;
      const cur = dayLog.checklist[key] || '';
      const cls = cur === '✓' ? 'active-ok' : cur === '—' ? 'active-skip' : cur === '✗' ? 'active-fail' : '';
      html += `
        <div class="exercise">
          <div class="name">${name}</div>
          <div class="status-group">
            <button data-key="${key}" data-val="✓" class="${cur==='✓'?'active-ok':''}">✓</button>
            <button data-key="${key}" data-val="—" class="${cur==='—'?'active-skip':''}">—</button>
            <button data-key="${key}" data-val="✗" class="${cur==='✗'?'active-fail':''}">✗</button>
          </div>
        </div>`;
    });
    html += `</div>`;
  }
  el.innerHTML = html;

  el.querySelectorAll('.status-group button').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      const val = btn.dataset.val;
      const logs = store.get('logs', {});
      const day = logs[todayKey()] || { checklist: {} };
      day.checklist = day.checklist || {};
      day.checklist[key] = val;
      logs[todayKey()] = day;
      store.set('logs', logs);
      renderToday();
    });
  });
}

// ===== Вкладка «Замеры» =====
function renderLog() {
  const el = document.getElementById('tab-log');
  const logs = store.get('logs', {});
  const keys = Object.keys(logs).sort().reverse().slice(0, 14);

  let historyHtml = keys.map(k => {
    const d = logs[k];
    const flags = [];
    if (d.pain === 3) flags.push('боль 3');
    if (d.swellingAM >= 2) flags.push('отёк утро ≥2');
    if (d.swellingPM >= 2) flags.push('отёк вечер ≥2');
    return `<div class="history-item">
      <div class="date">${fmtDate(new Date(k))}</div>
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
      <input type="date" name="date" value="${todayKey()}">
      <label>Колено к стене — левая, см</label>
      <input type="number" step="0.5" name="kneeLeft">
      <label>Колено к стене — правая, см</label>
      <input type="number" step="0.5" name="kneeRight">
      <label>Боль при ходьбе (0–3)</label>
      <select name="pain"><option value="">—</option><option>0</option><option>1</option><option>2</option><option>3</option></select>
      <label>Отёк утром (0–3)</label>
      <select name="swellingAM"><option value="">—</option><option>0</option><option>1</option><option>2</option><option>3</option></select>
      <label>Отёк вечером (0–3)</label>
      <select name="swellingPM"><option value="">—</option><option>0</option><option>1</option><option>2</option><option>3</option></select>
      <label>Минут на ногах</label>
      <input type="number" name="minutes">
      <label>Комментарий</label>
      <textarea name="note" rows="2"></textarea>
      <button type="submit">Сохранить</button>
    </form>
    <h3 style="margin-top:20px">История</h3>
    ${historyHtml}
  `;

  el.querySelector('#log-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const dateKey = fd.get('date');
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
    renderLog();
  });
}

// ===== Вкладка «Прогресс» =====
function renderProgress() {
  const el = document.getElementById('tab-progress');
  const logs = store.get('logs', {});
  const dates = Object.keys(logs).sort();
  const first = dates.find(k => logs[k].kneeLeft != null);
  const last = [...dates].reverse().find(k => logs[k].kneeLeft != null);
  const startVal = first ? logs[first].kneeLeft : null;
  const lastVal = last ? logs[last].kneeLeft : null;
  const progress = (startVal && lastVal && 8 > startVal)
    ? Math.min(100, (lastVal - startVal) / (8 - startVal) * 100) : null;

  // красные флаги за 7 дней
  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
  let redDays = 0;
  dates.forEach(k => {
    if (new Date(k) >= weekAgo) {
      const d = logs[k];
      if (d.pain === 3 || d.swellingAM >= 2) redDays++;
    }
  });

  el.innerHTML = `
    <div class="progress-card">
      <div><strong>Последний замер:</strong> ${lastVal ?? '—'} см</div>
      <div><strong>Старт:</strong> ${startVal ?? '—'} см</div>
      <div><strong>Цель:</strong> 8 см</div>
      <div class="progress-bar"><div style="width:${progress ?? 0}%"></div></div>
      <div style="margin-top:4px">${progress != null ? Math.round(progress) + '%' : '—'}</div>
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

// ===== Навигация =====
function showTab(name) {
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  ['today', 'log', 'progress'].forEach(t => {
    document.getElementById('tab-' + t).hidden = (t !== name);
  });
  if (name === 'today') renderToday();
  if (name === 'log') renderLog();
  if (name === 'progress') renderProgress();
}

document.querySelectorAll('nav button').forEach(b => {
  b.addEventListener('click', () => showTab(b.dataset.tab));
});

// ===== Старт =====
document.getElementById('today-date').textContent = fmtDate(new Date());
showTab('today');

// Service Worker для офлайна
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}