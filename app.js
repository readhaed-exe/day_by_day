const STORAGE_KEY = "day-by-day-pwa-state-v1";
const ROUTES = ["today", "habits", "stats", "data"];
const COLORS = ["#0f9f8f", "#3978d6", "#d94f4f", "#de9f2d", "#8067d8", "#2f9d5b", "#d36b4c"];

const icons = {
  "archive": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/></svg>',
  "chart": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
  "check": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>',
  "chevron-left": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  "chevron-right": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  "database": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/></svg>',
  "download": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>',
  "minus": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
  "plus": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  "repeat": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
  "sun": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  "trash": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 15H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
  "upload": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/></svg>'
};

const els = {};
let state = loadState();
let selectedDate = getTodayKey();
let route = "today";
let toastTimer = 0;

document.addEventListener("DOMContentLoaded", () => {
  bindElements();
  injectIcons();
  bindEvents();
  route = getRouteFromHash();
  selectedDate = state.ui?.selectedDate || getTodayKey();
  render();
  registerServiceWorker();
});

function bindElements() {
  Object.assign(els, {
    activeTasks: document.querySelector("#activeTasks"),
    clearDoneButton: document.querySelector("#clearDoneButton"),
    completedCount: document.querySelector("#completedCount"),
    completedPanel: document.querySelector("#completedPanel"),
    completedTasks: document.querySelector("#completedTasks"),
    dataSnapshot: document.querySelector("#dataSnapshot"),
    dataSnapshotTitle: document.querySelector("#dataSnapshotTitle"),
    dateEyebrow: document.querySelector("#dateEyebrow"),
    exportButton: document.querySelector("#exportButton"),
    habitForm: document.querySelector("#habitForm"),
    habitManager: document.querySelector("#habitManager"),
    heatmap: document.querySelector("#heatmap"),
    importInput: document.querySelector("#importInput"),
    nextDayButton: document.querySelector("#nextDayButton"),
    pageTitle: document.querySelector("#pageTitle"),
    prevDayButton: document.querySelector("#prevDayButton"),
    resetButton: document.querySelector("#resetButton"),
    streakPanel: document.querySelector("#streakPanel"),
    summaryGrid: document.querySelector("#summaryGrid"),
    taskForm: document.querySelector("#taskForm"),
    taskInput: document.querySelector("#taskInput"),
    taskPriority: document.querySelector("#taskPriority"),
    todayButton: document.querySelector("#todayButton"),
    todayHabits: document.querySelector("#todayHabits"),
    toast: document.querySelector("#toast"),
    weeklyPanel: document.querySelector("#weeklyPanel")
  });
}

function injectIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((node) => {
    const name = node.dataset.icon;
    if (icons[name]) node.innerHTML = icons[name];
  });
}

function bindEvents() {
  window.addEventListener("hashchange", () => {
    route = getRouteFromHash();
    render();
  });

  document.querySelectorAll("[data-route], [data-route-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextRoute = button.dataset.route || button.dataset.routeJump;
      window.location.hash = nextRoute;
    });
  });

  els.prevDayButton.addEventListener("click", () => shiftSelectedDate(-1));
  els.nextDayButton.addEventListener("click", () => shiftSelectedDate(1));
  els.todayButton.addEventListener("click", () => {
    selectedDate = getTodayKey();
    persistUiDate();
    render();
  });

  els.taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(els.taskInput.value, els.taskPriority.value);
  });

  els.habitForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addHabitFromForm();
  });

  els.clearDoneButton.addEventListener("click", () => {
    const done = tasksForDate(selectedDate).filter((task) => task.done);
    if (!done.length) {
      showToast("За этот день выполненных задач нет");
      return;
    }
    state.tasks = state.tasks.filter((task) => !(task.date === selectedDate && task.done));
    saveAndRender("Выполненные задачи скрыты");
  });

  els.exportButton.addEventListener("click", exportData);
  els.importInput.addEventListener("change", importData);
  els.resetButton.addEventListener("click", resetData);
}

function render() {
  route = ROUTES.includes(route) ? route : "today";
  selectedDate = selectedDate || getTodayKey();
  updateShell();
  renderToday();
  renderHabitManager();
  renderStats();
  renderDataSnapshot();
}

function updateShell() {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle("is-active", page.dataset.page === route);
  });
  document.querySelectorAll("[data-route]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.route === route);
  });

  const titleMap = {
    today: isToday(selectedDate) ? "Сегодня" : "День",
    habits: "Привычки",
    stats: "Статистика",
    data: "Данные"
  };

  els.pageTitle.textContent = titleMap[route] || "Сегодня";
  els.dateEyebrow.textContent = formatLongDate(selectedDate);
  els.todayButton.disabled = isToday(selectedDate);
}

function renderToday() {
  const activeHabits = getActiveHabits();
  const score = getDayScore(selectedDate);
  const activeTasks = tasksForDate(selectedDate).filter((task) => !task.done);
  const completedTasks = tasksForDate(selectedDate).filter((task) => task.done);
  const smokeHabit = activeHabits.find((habit) => /кур|smok|никот/i.test(habit.name));
  const smokeStreak = smokeHabit ? getStreak(smokeHabit.id, getTodayKey()) : 0;

  els.summaryGrid.innerHTML = [
    summaryCard("Фокус дня", score, "%", "Выполнение привычек", true),
    summaryCard("Привычки", completedHabitCount(selectedDate), `/${activeHabits.length}`, "Готово за день"),
    summaryCard("Задачи", activeTasks.length, "", "Осталось в списке"),
    summaryCard("No smoking", smokeStreak, "дн.", "Текущая серия")
  ].join("");

  els.todayHabits.innerHTML = activeHabits.length
    ? activeHabits.map((habit) => habitCard(habit, selectedDate)).join("")
    : emptyState("Активных привычек пока нет");
  injectIcons(els.todayHabits);
  bindHabitCards();

  els.activeTasks.innerHTML = activeTasks.length
    ? activeTasks.map(taskCard).join("")
    : emptyState("Список чист");
  els.completedTasks.innerHTML = completedTasks.length
    ? completedTasks.map(taskCard).join("")
    : emptyState("Пока пусто");
  els.completedCount.textContent = completedTasks.length;
  injectIcons(els.activeTasks);
  injectIcons(els.completedTasks);
  bindTaskCards();
}

function summaryCard(kicker, value, unit, label, primary = false) {
  return `
    <article class="summary-card ${primary ? "primary" : ""}">
      <p class="eyebrow">${escapeHtml(kicker)}</p>
      <div class="summary-value">
        <span>${escapeHtml(String(value))}</span>
        ${unit ? `<small>${escapeHtml(unit)}</small>` : ""}
      </div>
      <p class="summary-label">${escapeHtml(label)}</p>
    </article>
  `;
}

function habitCard(habit, dateKey) {
  const entry = getEntry(dateKey, habit.id);
  const value = normalizeHabitValue(habit, entry?.value);
  const progress = getHabitProgress(habit, value);
  const complete = isHabitComplete(habit, value);
  const status = complete ? "Готово" : "В процессе";
  const meta = habitMeta(habit, value);
  const controls = habit.type === "check"
    ? `<button class="check-button ${complete ? "is-on" : ""}" data-habit-toggle="${habit.id}" type="button" aria-label="${escapeAttr(habit.name)}">${icons.check}</button>`
    : `${numberControl(habit, value)}${habit.type === "limit" ? limitPassButton(habit, complete) : ""}`;

  return `
    <article class="habit-card ${complete ? "is-complete" : ""}" style="--habit-color: ${habit.color}">
      <div class="habit-title-row">
        <div>
          <h3>${escapeHtml(habit.name)}</h3>
          <p class="habit-meta">${escapeHtml(meta)}</p>
        </div>
        <span class="habit-status ${complete ? "" : "pending"}">${status}</span>
      </div>
      <div class="progress-track" aria-hidden="true">
        <div class="progress-bar" style="--progress: ${Math.round(progress * 100)}%"></div>
      </div>
      <div class="habit-control-row">${controls}</div>
    </article>
  `;
}

function numberControl(habit, value) {
  const step = habit.type === "number" && Number(habit.target) % 1 !== 0 ? 0.5 : 1;
  return `
    <div class="stepper" data-habit-stepper="${habit.id}">
      <button data-step="${-step}" type="button" aria-label="Уменьшить">${icons.minus}</button>
      <input data-habit-input="${habit.id}" type="number" min="0" step="${step}" value="${formatNumber(value)}" aria-label="${escapeAttr(habit.name)}" />
      <button data-step="${step}" type="button" aria-label="Увеличить">${icons.plus}</button>
    </div>
  `;
}

function limitPassButton(habit, complete) {
  return `
    <button class="check-button compact ${complete ? "is-on" : ""}" data-habit-limit-pass="${habit.id}" type="button" aria-label="Отметить лимит">
      ${icons.check}
    </button>
  `;
}

function bindHabitCards() {
  els.todayHabits.querySelectorAll("[data-habit-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const habit = state.habits.find((item) => item.id === button.dataset.habitToggle);
      const current = normalizeHabitValue(habit, getEntry(selectedDate, habit.id)?.value);
      setHabitValue(selectedDate, habit.id, !current);
    });
  });

  els.todayHabits.querySelectorAll("[data-habit-stepper]").forEach((stepper) => {
    const habit = state.habits.find((item) => item.id === stepper.dataset.habitStepper);
    stepper.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        const current = normalizeHabitValue(habit, getEntry(selectedDate, habit.id)?.value);
        const next = Math.max(0, roundToStep(Number(current) + Number(button.dataset.step)));
        setHabitValue(selectedDate, habit.id, next);
      });
    });
  });

  els.todayHabits.querySelectorAll("[data-habit-input]").forEach((input) => {
    input.addEventListener("change", () => {
      const habit = state.habits.find((item) => item.id === input.dataset.habitInput);
      const next = Math.max(0, Number(input.value) || 0);
      setHabitValue(selectedDate, habit.id, roundToStep(next));
    });
  });

  els.todayHabits.querySelectorAll("[data-habit-limit-pass]").forEach((button) => {
    button.addEventListener("click", () => {
      const habit = state.habits.find((item) => item.id === button.dataset.habitLimitPass);
      if (!habit) return;
      setHabitValue(selectedDate, habit.id, Number(habit.target || 0));
    });
  });
}

function renderHabitManager() {
  els.habitManager.innerHTML = state.habits.length
    ? state.habits.map(managerCard).join("")
    : emptyState("Привычек пока нет");
  injectIcons(els.habitManager);
  bindHabitManager();
}

function managerCard(habit) {
  const isActive = !habit.archived;
  return `
    <article class="manager-card" style="--habit-color: ${habit.color}">
      <div class="manager-top">
        <h3>${escapeHtml(habit.name)}</h3>
        <button class="toggle-chip ${isActive ? "is-on" : ""}" data-habit-active="${habit.id}" type="button">
          <span data-icon="check"></span>
          ${isActive ? "Активна" : "Архив"}
        </button>
      </div>
      <div class="manager-grid">
        <input data-habit-field="name" data-habit-id="${habit.id}" type="text" maxlength="48" value="${escapeAttr(habit.name)}" aria-label="Название привычки" />
        <select data-habit-field="type" data-habit-id="${habit.id}" aria-label="Тип привычки">
          <option value="check" ${habit.type === "check" ? "selected" : ""}>Да / нет</option>
          <option value="number" ${habit.type === "number" ? "selected" : ""}>Количество</option>
          <option value="limit" ${habit.type === "limit" ? "selected" : ""}>Лимит</option>
        </select>
      </div>
      <div class="manager-grid three">
        <input data-habit-field="unit" data-habit-id="${habit.id}" type="text" maxlength="18" value="${escapeAttr(habit.unit || "")}" placeholder="Ед." aria-label="Единица измерения" />
        <input data-habit-field="target" data-habit-id="${habit.id}" type="number" min="0" step="0.5" value="${escapeAttr(String(habit.target ?? 1))}" aria-label="Цель" />
        <button class="icon-button" data-habit-delete="${habit.id}" type="button" aria-label="Удалить привычку" title="Удалить привычку">
          <span data-icon="trash"></span>
        </button>
      </div>
      <div class="swatch-row" aria-label="Цвет привычки">
        ${COLORS.map((color) => `<button class="swatch ${habit.color === color ? "is-active" : ""}" style="--swatch: ${color}" data-habit-color="${habit.id}" data-color="${color}" type="button" aria-label="${color}"></button>`).join("")}
      </div>
    </article>
  `;
}

function bindHabitManager() {
  els.habitManager.querySelectorAll("[data-habit-field]").forEach((field) => {
    field.addEventListener("change", () => {
      const habit = state.habits.find((item) => item.id === field.dataset.habitId);
      if (!habit) return;
      const key = field.dataset.habitField;
      if (key === "target") {
        habit.target = Math.max(0, Number(field.value) || 0);
      } else {
        habit[key] = field.value.trim();
      }
      if (!habit.name) habit.name = "Привычка";
      saveAndRender("Привычка обновлена");
    });
  });

  els.habitManager.querySelectorAll("[data-habit-active]").forEach((button) => {
    button.addEventListener("click", () => {
      const habit = state.habits.find((item) => item.id === button.dataset.habitActive);
      if (!habit) return;
      habit.archived = !habit.archived;
      saveAndRender(habit.archived ? "Привычка в архиве" : "Привычка активна");
    });
  });

  els.habitManager.querySelectorAll("[data-habit-color]").forEach((button) => {
    button.addEventListener("click", () => {
      const habit = state.habits.find((item) => item.id === button.dataset.habitColor);
      if (!habit) return;
      habit.color = button.dataset.color;
      saveAndRender("Цвет обновлен");
    });
  });

  els.habitManager.querySelectorAll("[data-habit-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      const habit = state.habits.find((item) => item.id === button.dataset.habitDelete);
      if (!habit) return;
      const ok = window.confirm(`Удалить "${habit.name}" вместе с историей?`);
      if (!ok) return;
      state.habits = state.habits.filter((item) => item.id !== habit.id);
      Object.values(state.entries).forEach((day) => delete day[habit.id]);
      saveAndRender("Привычка удалена");
    });
  });
}

function renderStats() {
  const activeHabits = getActiveHabits();
  const weeklyRows = activeHabits.map((habit) => {
    const rate = getCompletionRate(habit.id, 7, getTodayKey());
    return `
      <div class="bar-row" style="--habit-color: ${habit.color}">
        <div class="bar-label">${escapeHtml(habit.name)}</div>
        <div class="bar-track"><div class="bar-fill" style="--bar: ${rate}%"></div></div>
        <div class="bar-value">${rate}%</div>
      </div>
    `;
  }).join("");

  els.weeklyPanel.innerHTML = `
    <div class="section-heading">
      <div>
        <p class="section-kicker">7 дней</p>
        <h2>Выполнение</h2>
      </div>
    </div>
    <div class="bar-list">${weeklyRows || emptyState("Нет активных привычек")}</div>
  `;

  const streakRows = activeHabits.map((habit) => `
    <div class="streak-card">
      <div class="streak-name">${escapeHtml(habit.name)}</div>
      <div class="streak-value">${getStreak(habit.id, getTodayKey())}</div>
    </div>
  `).join("");

  els.streakPanel.innerHTML = `
    <div class="section-heading">
      <div>
        <p class="section-kicker">Серии</p>
        <h2>Подряд</h2>
      </div>
    </div>
    <div class="streak-list">${streakRows || emptyState("Пока пусто")}</div>
  `;

  els.heatmap.innerHTML = activeHabits.length ? activeHabits.map(heatRow).join("") : emptyState("Нет данных");
}

function heatRow(habit) {
  const days = rangeDays(34, getTodayKey()).reverse();
  const cells = days.map((dateKey) => {
    const future = dateKey > getTodayKey();
    const entry = getEntry(dateKey, habit.id);
    const value = normalizeHabitValue(habit, entry?.value);
    const complete = isHabitComplete(habit, value);
    const touched = entry && entry.value !== undefined && entry.value !== "";
    const className = future ? "future" : complete ? "done" : touched ? "miss" : "";
    return `<span class="heat-cell ${className}" title="${formatShortDate(dateKey)}"></span>`;
  }).join("");
  return `
    <div class="heat-row" style="--habit-color: ${habit.color}">
      <div class="heat-label">${escapeHtml(habit.name)}</div>
      ${cells}
    </div>
  `;
}

function renderDataSnapshot() {
  const entriesCount = Object.keys(state.entries).length;
  const completed = state.tasks.filter((task) => task.done).length;
  const active = state.tasks.length - completed;
  els.dataSnapshotTitle.textContent = `Обновлено ${formatTime(new Date())}`;
  els.dataSnapshot.innerHTML = [
    snapshotItem("Привычки", state.habits.length),
    snapshotItem("Дни", entriesCount),
    snapshotItem("Задачи", active),
    snapshotItem("Готово", completed)
  ].join("");
}

function snapshotItem(label, value) {
  return `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(String(value))}</dd></div>`;
}

function bindTaskCards() {
  document.querySelectorAll("[data-task-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const task = state.tasks.find((item) => item.id === button.dataset.taskToggle);
      if (!task) return;
      task.done = !task.done;
      task.completedAt = task.done ? new Date().toISOString() : null;
      saveAndRender(task.done ? "Задача выполнена" : "Задача возвращена");
    });
  });

  document.querySelectorAll("[data-task-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      state.tasks = state.tasks.filter((item) => item.id !== button.dataset.taskDelete);
      saveAndRender("Задача удалена");
    });
  });
}

function taskCard(task) {
  return `
    <article class="task-card ${task.done ? "done" : ""}">
      <button class="task-check ${task.done ? "is-on" : ""}" data-task-toggle="${task.id}" type="button" aria-label="Отметить задачу">
        <span data-icon="check"></span>
      </button>
      <div>
        <p class="task-title">${escapeHtml(task.text)}</p>
        <div class="task-meta">
          <span class="priority-dot ${task.priority}"></span>
          <span>${priorityLabel(task.priority)}</span>
        </div>
      </div>
      <button class="icon-button" data-task-delete="${task.id}" type="button" aria-label="Удалить задачу" title="Удалить задачу">
        <span data-icon="trash"></span>
      </button>
    </article>
  `;
}

function addTask(text, priority) {
  const clean = text.trim();
  if (!clean) return;
  state.tasks.unshift({
    id: createId("task"),
    text: clean,
    priority,
    date: selectedDate,
    done: false,
    createdAt: new Date().toISOString(),
    completedAt: null
  });
  els.taskInput.value = "";
  els.taskPriority.value = "normal";
  saveAndRender("Задача добавлена");
}

function addHabitFromForm() {
  const name = document.querySelector("#habitName").value.trim();
  const type = document.querySelector("#habitType").value;
  const target = Math.max(0, Number(document.querySelector("#habitTarget").value) || (type === "limit" ? 0 : 1));
  const unit = document.querySelector("#habitUnit").value.trim();
  if (!name) return;
  state.habits.push({
    id: createId("habit"),
    name,
    type,
    target,
    unit,
    color: COLORS[state.habits.length % COLORS.length],
    archived: false,
    createdAt: new Date().toISOString()
  });
  els.habitForm.reset();
  document.querySelector("#habitTarget").value = "1";
  saveAndRender("Привычка создана");
}

function setHabitValue(dateKey, habitId, value) {
  state.entries[dateKey] = state.entries[dateKey] || {};
  state.entries[dateKey][habitId] = {
    value,
    updatedAt: new Date().toISOString()
  };
  saveAndRender("День обновлен");
}

function getEntry(dateKey, habitId) {
  return state.entries?.[dateKey]?.[habitId];
}

function getActiveHabits() {
  return state.habits.filter((habit) => !habit.archived);
}

function tasksForDate(dateKey) {
  return state.tasks.filter((task) => task.date === dateKey);
}

function normalizeHabitValue(habit, rawValue) {
  if (habit.type === "check") return Boolean(rawValue);
  if (rawValue === undefined || rawValue === null || rawValue === "") return "";
  return Number(rawValue) || 0;
}

function isHabitComplete(habit, value) {
  if (habit.type === "check") return value === true;
  if (value === "") return false;
  if (habit.type === "limit") return Number(value) <= Number(habit.target || 0);
  return Number(value) >= Number(habit.target || 1);
}

function getHabitProgress(habit, value) {
  if (habit.type === "check") return value === true ? 1 : 0;
  if (value === "") return 0;
  const numeric = Number(value) || 0;
  const target = Number(habit.target || 0);
  if (habit.type === "limit") {
    if (numeric <= target) return 1;
    return Math.max(0, 1 - Math.min(numeric - target, 10) / 10);
  }
  return Math.max(0, Math.min(1, numeric / Math.max(1, target)));
}

function habitMeta(habit, value) {
  if (habit.type === "check") return "Отметка за день";
  const unit = habit.unit ? ` ${habit.unit}` : "";
  if (value === "" && habit.type === "limit") return `Лимит ${habit.target}${unit}`;
  const current = value === "" ? 0 : value;
  if (habit.type === "limit") return `${current}${unit} при лимите ${habit.target}${unit}`;
  return `${current}${unit} из ${habit.target}${unit}`;
}

function completedHabitCount(dateKey) {
  return getActiveHabits().filter((habit) => {
    const value = normalizeHabitValue(habit, getEntry(dateKey, habit.id)?.value);
    return isHabitComplete(habit, value);
  }).length;
}

function getDayScore(dateKey) {
  const habits = getActiveHabits();
  if (!habits.length) return 0;
  const sum = habits.reduce((total, habit) => {
    const value = normalizeHabitValue(habit, getEntry(dateKey, habit.id)?.value);
    return total + getHabitProgress(habit, value);
  }, 0);
  return Math.round((sum / habits.length) * 100);
}

function getCompletionRate(habitId, days, endDateKey) {
  const habit = state.habits.find((item) => item.id === habitId);
  if (!habit) return 0;
  const keys = rangeDays(days - 1, endDateKey);
  const done = keys.filter((dateKey) => {
    const value = normalizeHabitValue(habit, getEntry(dateKey, habit.id)?.value);
    return isHabitComplete(habit, value);
  }).length;
  return Math.round((done / keys.length) * 100);
}

function getStreak(habitId, endDateKey) {
  const habit = state.habits.find((item) => item.id === habitId);
  if (!habit) return 0;
  let date = parseDateKey(endDateKey);
  let count = 0;
  for (let index = 0; index < 365; index += 1) {
    const key = toDateKey(date);
    const value = normalizeHabitValue(habit, getEntry(key, habit.id)?.value);
    if (!isHabitComplete(habit, value)) break;
    count += 1;
    date.setDate(date.getDate() - 1);
  }
  return count;
}

function rangeDays(back, endDateKey) {
  const end = parseDateKey(endDateKey);
  const days = [];
  for (let index = back; index >= 0; index -= 1) {
    const date = new Date(end);
    date.setDate(end.getDate() - index);
    days.push(toDateKey(date));
  }
  return days;
}

function exportData() {
  const payload = JSON.stringify(state, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `day-by-day-backup-${getTodayKey()}.json`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  showToast("Экспорт готов");
}

function importData(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const incoming = JSON.parse(String(reader.result));
      state = normalizeState(incoming);
      selectedDate = state.ui?.selectedDate || getTodayKey();
      saveAndRender("Данные импортированы");
    } catch (error) {
      showToast("Не получилось импортировать JSON");
    } finally {
      event.target.value = "";
    }
  });
  reader.readAsText(file);
}

function resetData() {
  const ok = window.confirm("Сбросить все привычки, задачи и историю?");
  if (!ok) return;
  state = createInitialState();
  selectedDate = getTodayKey();
  saveAndRender("Данные сброшены");
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    return normalizeState(JSON.parse(raw));
  } catch (error) {
    return createInitialState();
  }
}

function normalizeState(input) {
  const fallback = createInitialState();
  const next = {
    version: 1,
    createdAt: input.createdAt || fallback.createdAt,
    updatedAt: new Date().toISOString(),
    habits: Array.isArray(input.habits) ? input.habits : fallback.habits,
    entries: input.entries && typeof input.entries === "object" ? input.entries : {},
    tasks: Array.isArray(input.tasks) ? input.tasks : [],
    ui: input.ui && typeof input.ui === "object" ? input.ui : { selectedDate: getTodayKey() }
  };
  next.habits = next.habits.map((habit, index) => ({
    id: habit.id || createId("habit"),
    name: habit.name || "Привычка",
    type: ["check", "number", "limit"].includes(habit.type) ? habit.type : "check",
    target: Number(habit.target ?? 1),
    unit: habit.unit || "",
    color: habit.color || COLORS[index % COLORS.length],
    archived: Boolean(habit.archived),
    createdAt: habit.createdAt || new Date().toISOString()
  }));
  next.tasks = next.tasks.map((task) => ({
    id: task.id || createId("task"),
    text: task.text || "Задача",
    priority: ["low", "normal", "high"].includes(task.priority) ? task.priority : "normal",
    date: task.date || getTodayKey(),
    done: Boolean(task.done),
    createdAt: task.createdAt || new Date().toISOString(),
    completedAt: task.completedAt || null
  }));
  return next;
}

function createInitialState() {
  const now = new Date().toISOString();
  const habits = [
    { name: "Не курить", type: "limit", target: 0, unit: "сигарет", color: "#d94f4f" },
    { name: "Спорт", type: "check", target: 1, unit: "", color: "#0f9f8f" },
    { name: "Здоровое питание", type: "check", target: 1, unit: "", color: "#2f9d5b" },
    { name: "Вода", type: "number", target: 8, unit: "стаканов", color: "#3978d6" },
    { name: "Сон", type: "number", target: 7.5, unit: "часов", color: "#8067d8" }
  ].map((habit) => ({
    ...habit,
    id: createId("habit"),
    archived: false,
    createdAt: now
  }));

  return {
    version: 1,
    createdAt: now,
    updatedAt: now,
    habits,
    entries: {},
    tasks: [],
    ui: { selectedDate: getTodayKey() }
  };
}

function saveState() {
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function saveAndRender(message) {
  saveState();
  render();
  if (message) showToast(message);
}

function persistUiDate() {
  state.ui = state.ui || {};
  state.ui.selectedDate = selectedDate;
  saveState();
}

function shiftSelectedDate(delta) {
  const date = parseDateKey(selectedDate);
  date.setDate(date.getDate() + delta);
  selectedDate = toDateKey(date);
  persistUiDate();
  render();
}

function getRouteFromHash() {
  const hash = window.location.hash.replace("#", "");
  return ROUTES.includes(hash) ? hash : "today";
}

function emptyState(text) {
  return `<div class="empty-state">${escapeHtml(text)}</div>`;
}

function priorityLabel(priority) {
  const labels = { high: "Важное", low: "Легкое", normal: "Обычное" };
  return labels[priority] || labels.normal;
}

function createId(prefix) {
  if (crypto?.randomUUID) return `${prefix}-${crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getTodayKey() {
  return toDateKey(new Date());
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function isToday(dateKey) {
  return dateKey === getTodayKey();
}

function formatLongDate(dateKey) {
  return new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(parseDateKey(dateKey));
}

function formatShortDate(dateKey) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "short"
  }).format(parseDateKey(dateKey));
}

function formatTime(date) {
  return new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function formatNumber(value) {
  if (value === "") return "";
  return Number.isInteger(Number(value)) ? String(Number(value)) : String(Number(value).toFixed(1)).replace(".", ".");
}

function roundToStep(value) {
  return Math.round(value * 2) / 2;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => els.toast.classList.remove("is-visible"), 1900);
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol === "file:") return;
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
