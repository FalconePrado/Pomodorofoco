const modes = {
  focus: { duration: 25 * 60, caption: "HORA DE FOCAR", hint: "um bloco de cada vez" },
  short: { duration: 5 * 60, caption: "PAUSA CURTA", hint: "descanse um pouquinho" },
  long: { duration: 15 * 60, caption: "PAUSA LONGA", hint: "você merece essa pausa" }
};

const STORAGE_KEY = "foco-study-tasks";
const STUDY_SESSIONS_KEY = "foco-study-sessions";
const PROJECTS_STORAGE_KEY = "foco-study-projects";
const COUNT_UP_DRAFT_KEY = "foco-count-up-draft";
const MAX_POMODORO_GOAL = 20;
const WEEKDAY_NAMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const LEGACY_PROJECT_COLORS = ["#f26b6b", "#4d74f5", "#e7a54a", "#28a7e8", "#a47bf4", "#36b992"];
const PROJECT_COLORS = [
  ["#b0bec5", "Cinza claro"], ["#7688f8", "Azul lavanda"], ["#66c3df", "Azul claro"],
  ["#e7a54a", "Amarelo queimado"], ["#be42b8", "Magenta"], ["#eb6083", "Rosa"],
  ["#f9d94c", "Amarelo"], ["#a1cc61", "Verde claro"], ["#ff7952", "Laranja"],
  ["#a47bf4", "Lilás"], ["#28a7e8", "Azul"], ["#8ce0b1", "Verde menta"],
  ["#9850d9", "Roxo"], ["#4d74f5", "Azul royal"], ["#df5bd4", "Rosa vivo"],
  ["#f26b6b", "Coral"], ["#a3a3a3", "Cinza"], ["#b49b91", "Bege"],
  ["#36b992", "Verde"], ["#505055", "Cinza escuro"]
];
const DEFAULT_PROJECT_COLOR = "#ff7952";
const modeButtons = [...document.querySelectorAll(".mode-button")];
const navButtons = [...document.querySelectorAll(".sidebar-item[data-view]")];
const homeView = document.querySelector("#home-view");
const statisticsView = document.querySelector("#statistics-view");
const timeValue = document.querySelector("#time-value");
const timerCaption = document.querySelector("#timer-caption");
const timerHint = document.querySelector("#timer-hint");
const timerProgress = document.querySelector("#timer-progress");
const startButton = document.querySelector("#start-button");
const startLabel = document.querySelector("#start-label");
const startIcon = document.querySelector("#start-icon");
const resetButton = document.querySelector("#reset-button");
const focusScreen = document.querySelector("#focus-screen");
const focusFullscreenContainer = document.querySelector("#focus-fullscreen-container");
const flipClock = document.querySelector("#flip-clock");
const flipMinutes = document.querySelector("#flip-minutes");
const flipSeconds = document.querySelector("#flip-seconds");
const flipClose = document.querySelector("#flip-close");
const flipToggle = document.querySelector("#flip-toggle");
const flipFinish = document.querySelector("#flip-finish");
const openFocusScreenButton = document.querySelector("#open-focus-screen");
const closeFocusScreenButton = document.querySelector("#close-focus-screen");
const focusStartButton = document.querySelector("#focus-start-button");
const focusStartLabel = document.querySelector("#focus-start-label");
const focusStartIcon = document.querySelector("#focus-start-icon");
const focusFinishButton = document.querySelector("#focus-finish-button");
const timerDirectionButton = document.querySelector("#timer-direction-button");
const timerDirectionDialog = document.querySelector("#timer-direction-dialog");
const timerDirectionForm = document.querySelector("#timer-direction-form");
const timerDirectionCancel = document.querySelector("#timer-direction-cancel");
const timerCountdownLabel = document.querySelector("#timer-countdown-label");
const ambientSoundButton = document.querySelector("#ambient-sound-button");
const ambientDialog = document.querySelector("#ambient-dialog");
const ambientForm = document.querySelector("#ambient-form");
const ambientVolume = document.querySelector("#ambient-volume");
const ambientCancel = document.querySelector("#ambient-cancel");
const ambientConfirm = document.querySelector("#ambient-confirm");
const ambientError = document.querySelector("#ambient-error");
const ambientSounds = new AmbientSounds();
const focusTime = document.querySelector("#focus-time");
const focusRingProgress = document.querySelector("#focus-ring-progress");
const focusModeCaption = document.querySelector("#focus-mode-caption");
const focusCurrentTask = document.querySelector("#focus-current-task");
const focusTodayMinutes = document.querySelector("#focus-today-minutes");
const focusTaskList = document.querySelector("#focus-task-list");
const focusTasksEmpty = document.querySelector("#focus-tasks-empty");
const focusTaskNote = document.querySelector("#focus-task-note");
const focusHistoryList = document.querySelector("#focus-history-list");
const focusHistoryEmpty = document.querySelector("#focus-history-empty");
const focusFullscreenButton = document.querySelector("#focus-fullscreen-button");
const focusSidebar = document.querySelector("#focus-sidebar");
const focusSidebarToggle = document.querySelector("#focus-sidebar-toggle");
const miniTimer = document.querySelector("#mini-timer");
const miniTimerTime = document.querySelector("#mini-timer-time");
const miniTimerDigits = document.querySelector("#mini-timer-digits");
const miniTimerCaption = document.querySelector("#mini-timer-caption");
const miniTimerExpand = document.querySelector("#mini-timer-expand");
const miniTimerOpen = document.querySelector("#mini-timer-open");
const miniTimerToggle = document.querySelector("#mini-timer-toggle");
const miniTimerReset = document.querySelector("#mini-timer-reset");
const completedCount = document.querySelector("#completed-count");
const cycleLabel = document.querySelector("#cycle-label");
const cycleFill = document.querySelector("#cycle-fill");
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskDateInput = document.querySelector("#task-date");
const taskPomosInput = document.querySelector("#task-pomos");
const taskSearchInput = document.querySelector("#task-search");
const pomoChoiceButtons = [...document.querySelectorAll(".pomo-choice")];
const pomoMoreButton = document.querySelector("#pomo-more-button");
const pomoMoreMenu = document.querySelector("#pomo-more-menu");
const projectList = document.querySelector("#project-list");
const projectPickerButton = document.querySelector("#project-picker-button");
const projectPickerMenu = document.querySelector("#project-picker-menu");
const createProjectButton = document.querySelector("#create-project-button");
const projectDialog = document.querySelector("#project-dialog");
const projectForm = document.querySelector("#project-form");
const projectNameInput = document.querySelector("#project-name");
const projectColors = document.querySelector("#project-colors");
const projectError = document.querySelector("#project-error");
const cancelProjectButton = document.querySelector("#cancel-project-button");
const renameProjectButton = document.querySelector("#rename-project-button");
const projectDialogTitle = document.querySelector("#project-dialog-title");
const projectSubmitButton = projectForm.querySelector('button[type="submit"]');
const deleteProjectDialog = document.querySelector("#delete-project-dialog");
const deleteProjectForm = document.querySelector("#delete-project-form");
const deleteProjectDescription = document.querySelector("#delete-project-description");
const deleteProjectError = document.querySelector("#delete-project-error");
const cancelDeleteProjectButton = document.querySelector("#cancel-delete-project");
const taskList = document.querySelector("#task-list");
const completedProjectsSection = document.querySelector("#completed-projects");
const completedProjectList = document.querySelector("#completed-project-list");
const taskTotal = document.querySelector("#task-total");
const emptyState = document.querySelector("#empty-state");
const currentTaskLabel = document.querySelector("#current-task-label");
const taskIndicator = document.querySelector(".task-indicator");
const todayStudyTime = document.querySelector("#today-study-time");
const weekSessionCount = document.querySelector("#week-session-count");
const weekStudyTime = document.querySelector("#week-study-time");
const sessionsChart = document.querySelector("#sessions-chart");
const hoursChart = document.querySelector("#hours-chart");
const statsThemePanel = document.querySelector("#stats-theme-panel");
const statsThemeChips = document.querySelector("#stats-theme-chips");
const statsBreakdown = document.querySelector("#stats-breakdown");
const statsBreakdownTitle = document.querySelector("#stats-breakdown-title");
const statsScopeButtons = document.querySelectorAll("[data-stats-scope]");
const pageTitle = document.querySelector("#page-title");
const dayHeadingMark = document.querySelector(".day-heading-mark");
const tasksTitle = document.querySelector("#tasks-title");
const dateLabel = document.querySelector("#today-date-label");
const summaryPanel = document.querySelector("#today-summary");
const estimatedTime = document.querySelector("#estimated-time");
const estimatedTimeLabel = document.querySelector("#estimated-time-label");
const projectSummaryScope = document.querySelector("#project-summary-scope");
const summaryScopeButtons = [...document.querySelectorAll("[data-summary-scope]")];
const projectSummaryNote = document.querySelector("#project-summary-note");
const pendingCount = document.querySelector("#pending-count");
const elapsedTime = document.querySelector("#elapsed-time");
const completedTaskCount = document.querySelector("#completed-count-today");
const todaySidebarMeta = document.querySelector("#today-sidebar-meta");
const tomorrowSidebarMeta = document.querySelector("#tomorrow-sidebar-meta");
const plannedSidebarMeta = document.querySelector("#planned-sidebar-meta");
const tasksSidebarMeta = document.querySelector("#tasks-sidebar-meta");
const taskDetailsPanel = document.querySelector("#task-details-panel");
const detailsTaskName = document.querySelector("#detail-task-name");
const detailTaskNameHeading = document.querySelector("#detail-task-name-heading");
const editTaskNameButton = document.querySelector("#edit-task-name");
const detailRenameForm = document.querySelector("#detail-rename-form");
const detailTaskNameInput = document.querySelector("#detail-task-name-input");
const detailRenameError = document.querySelector("#detail-rename-error");
const cancelTaskRenameButton = document.querySelector("#cancel-task-rename");
const closeTaskDetailsButton = document.querySelector("#close-task-details");
const detailPomodoroButton = document.querySelector("#detail-pomodoro-button");
const detailPomodoroValue = document.querySelector("#detail-pomodoro-value");
const pomoConfigPopover = document.querySelector("#pomo-config-popover");
const detailPlannedPomos = document.querySelector("#detail-planned-pomos");
const detailFocusMinutes = document.querySelector("#detail-focus-minutes");
const pomoEstimatePreview = document.querySelector("#pomo-estimate-preview");
const detailScheduleButton = document.querySelector("#detail-schedule-button");
const detailScheduleValue = document.querySelector("#detail-schedule-value");
const schedulePopover = document.querySelector("#schedule-popover");
const detailScheduleInput = document.querySelector("#detail-schedule-input");
const scheduleHelp = document.querySelector("#schedule-help");
const scheduleError = document.querySelector("#schedule-error");
const saveScheduleButton = document.querySelector("#save-schedule-button");
const detailDeadlineButton = document.querySelector("#detail-deadline-button");
const detailDeadlineValue = document.querySelector("#detail-deadline-value");
const deadlinePopover = document.querySelector("#deadline-popover");
const detailDeadlineInput = document.querySelector("#detail-deadline-input");
const deadlineError = document.querySelector("#deadline-error");
const detailProjectButton = document.querySelector("#detail-project-button");
const detailProjectValue = document.querySelector("#detail-project-value");
const detailProjectMenu = document.querySelector("#detail-project-menu");
const detailReminderButton = document.querySelector("#detail-reminder-button");
const detailReminderValue = document.querySelector("#detail-reminder-value");
const reminderPopover = document.querySelector("#reminder-popover");
const detailReminderEnabled = document.querySelector("#detail-reminder-enabled");
const detailReminderAt = document.querySelector("#detail-reminder-at");
const reminderError = document.querySelector("#reminder-error");
const repeatButton = document.querySelector("#detail-repeat-button");
const repeatValue = document.querySelector("#detail-repeat-value");
const repeatPopover = document.querySelector("#repeat-popover");
const repeatDailyInput = document.querySelector("#detail-repeat-daily");
const repeatDayInputs = [...document.querySelectorAll("[data-repeat-day]")];
const detailNotes = document.querySelector("#detail-notes");
const savePomodoroConfigButton = document.querySelector("#save-pomodoro-config");
const saveDeadlineButton = document.querySelector("#save-deadline-button");
const clearDeadlineButton = document.querySelector("#clear-deadline-button");
const saveReminderButton = document.querySelector("#save-reminder-button");
const saveRepeatButton = document.querySelector("#save-repeat-button");
const detailAddStageButton = document.querySelector("#detail-add-stage");
const detailStageForm = document.querySelector("#detail-stage-form");
const detailStageNameInput = document.querySelector("#detail-stage-name");
const detailStageGoalInput = document.querySelector("#detail-stage-goal");
const detailStageList = document.querySelector("#detail-stage-list");

let activeMode = "focus";
let timerDirection = "down";
let timerStarted = false;
let countUpDraft = null;
let countUpRecoveryBlocked = false;
let remainingSeconds = modes[activeMode].duration;
let timerDurationSeconds = modes[activeMode].duration;
let studySessions = loadStudySessions();
let completedSessions = studySessions.reduce((total, session) => total + sessionPomodoroCount(session), 0);
let intervalId = null;
let deadline = null;
let projects = loadProjects();
let tasks = loadTasks();
let activeTaskId = null;
let subtaskFormTaskId = null;
let activeView = "today";
let activeProjectId = null;
let projectSummaryPeriod = "daily";
let editingProjectId = null;
let deletingProjectId = null;
let newTaskProjectOverride;
let detailsTaskId = null;
let reminderIntervalId = null;
let taskSearchQuery = "";
let lastRenderedDate = localDateKey(new Date());
let statsScope = "general";
let statsThemeKey = null;

function findTarget(id) {
  for (const task of tasks) {
    if (task.id === id) return { task, subtask: null };
    const subtask = task.subtasks.find(current => current.id === id);
    if (subtask) return { task, subtask };
  }
  return null;
}

function getModeDuration(mode) {
  if (mode === "focus") {
    const target = findTarget(activeTaskId);
    if (target) return target.task.focusDurationMinutes * 60;
  }
  return modes[mode].duration;
}

function syncFocusDuration() {
  if (activeMode === "focus" && intervalId === null && !countUpDraft) {
    timerStarted = false;
    timerDurationSeconds = getModeDuration("focus");
    remainingSeconds = timerDirection === "up" ? 0 : timerDurationSeconds;
    setRunning(false);
    renderTimer();
  }
}

function sessionPomodoroCount(session) {
  return Number.isInteger(session.pomodoroCount) && session.pomodoroCount >= 0 ? session.pomodoroCount : 1;
}

function clearActiveIfInside(task) {
  if (activeTaskId === task.id || task.subtasks.some(subtask => subtask.id === activeTaskId)) {
    activeTaskId = null;
    syncFocusDuration();
  }
}

function canChangeCountUpTarget(taskId, subtaskId = null) {
  if (!countUpDraft || countUpDraft.taskId !== taskId ||
      (subtaskId && countUpDraft.subtaskId !== subtaskId)) return true;
  window.alert("Finalize a contagem antes de alterar ou remover esta tarefa.");
  return false;
}

function loadStudySessions() {
  try {
    const storedSessions = JSON.parse(localStorage.getItem(STUDY_SESSIONS_KEY) || "[]");
    if (!Array.isArray(storedSessions)) return [];
    return storedSessions.filter(session =>
      session &&
      typeof session.id === "string" &&
      Number.isFinite(session.completedAt) &&
      Number.isFinite(session.durationSeconds) &&
      session.durationSeconds > 0
    );
  } catch (error) {
    console.error("Não foi possível carregar o histórico de estudos.", error);
    return [];
  }
}

function saveStudySessions() {
  try {
    localStorage.setItem(STUDY_SESSIONS_KEY, JSON.stringify(studySessions));
  } catch (error) {
    console.error("Não foi possível salvar o histórico de estudos.", error);
  }
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isValidDateKey(dateKey) {
  if (typeof dateKey !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return false;
  const date = new Date(`${dateKey}T12:00:00`);
  return Number.isFinite(date.getTime()) && localDateKey(date) === dateKey;
}

function dateKeyOffset(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return localDateKey(date);
}

function dateFromKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

function nextDateKey(dateKey) {
  const date = dateFromKey(dateKey);
  date.setDate(date.getDate() + 1);
  return localDateKey(date);
}

function dateKeyDayNumber(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

function defaultScheduledDate(view = activeView) {
  return dateKeyOffset(view === "tomorrow" ? 1 : 0);
}

function getDefaultNewTaskProject() {
  return activeView === "project" ? activeProjectId : null;
}

function isProjectCompleted(projectId) {
  return projects.some(project => project.id === projectId && project.completed);
}

function sessionProjectId(session) {
  if (Object.prototype.hasOwnProperty.call(session, "projectId")) return session.projectId;
  return findTask(session.taskId)?.projectId || null;
}

function getProjectStudySeconds(projectId) {
  return studySessions.reduce((total, session) =>
    total + (sessionProjectId(session) === projectId ? session.durationSeconds : 0), 0);
}

function getRepeatTemplate(task) {
  const template = task.repeatSeriesId && findTask(task.repeatSeriesId);
  return template && template.repeatDaily ? template : null;
}

function isRecurringTask(task) {
  return task.repeatDaily || task.isRepeatOccurrence || task.repeatArchived === true;
}

function repeatsOnDate(template, dateKey) {
  return isValidDateKey(dateKey) && template.repeatDays.includes(dateFromKey(dateKey).getDay());
}

function isCurrentRecurringTask(task) {
  const todayKey = dateKeyOffset(0);
  if (task.scheduledDate !== todayKey) return false;
  const template = getRepeatTemplate(task);
  return !template || (todayKey >= template.repeatStartDate && repeatsOnDate(template, todayKey) &&
    (!template.deadlineDate || todayKey <= template.deadlineDate));
}

function isUnavailableContainerTask(task) {
  return (activeView === "project" || activeView === "tasks") &&
    isRecurringTask(task) && !isCurrentRecurringTask(task);
}

function updateRepeatField(task, field, value) {
  const template = getRepeatTemplate(task);
  if (!template) {
    task[field] = value;
    return;
  }
  const previous = template[field];
  tasks.filter(current => current.repeatSeriesId === template.id).forEach(current => {
    const untouchedFuture = current.scheduledDate > dateKeyOffset(0) &&
      !current.done && current.pomos === 0 && current.seconds === 0 &&
      current.subtasks.every(subtask => !subtask.done && subtask.pomos === 0 && subtask.seconds === 0);
    if (current === task || current === template || (untouchedFuture && current[field] === previous)) {
      current[field] = value;
    }
  });
}

function getOccurrenceReminder(template, dateKey) {
  if (!template.reminderAt) return null;
  const reminder = new Date(template.reminderAt);
  const scheduledReminder = dateFromKey(dateKey);
  scheduledReminder.setHours(reminder.getHours(), reminder.getMinutes(), 0, 0);
  return scheduledReminder.toISOString();
}

function cloneRecurringOccurrence(template, dateKey) {
  const latest = tasks.filter(task =>
    task.repeatSeriesId === template.id && task.scheduledDate < dateKey
  ).sort((a, b) => b.scheduledDate.localeCompare(a.scheduledDate))[0] || template;
  return {
    ...template,
    id: crypto.randomUUID(),
    done: false,
    completedAt: null,
    scheduledDate: dateKey,
    reminderAt: getOccurrenceReminder(template, dateKey),
    reminderSent: false,
    repeatDaily: false,
    repeatSeriesId: template.id,
    isRepeatOccurrence: true,
    pomos: 0,
    seconds: 0,
    partialFocusSeconds: 0,
    excessFocusSeconds: 0,
    subtasks: latest.subtasks.map(subtask => ({
      ...subtask,
      id: crypto.randomUUID(),
      done: false,
      pomos: 0,
      seconds: 0,
      partialFocusSeconds: 0,
      excessFocusSeconds: 0
    }))
  };
}

function materializeRecurringTasks(untilDateKey) {
  let changed = false;
  const templates = tasks.filter(task =>
    task.repeatDaily &&
    !isProjectCompleted(task.projectId) &&
    task.repeatSeriesId === task.id &&
    isValidDateKey(task.repeatStartDate || task.scheduledDate)
  );
  templates.forEach(template => {
    const startDateKey = template.repeatStartDate || template.scheduledDate;
    const endDateKey = isValidDateKey(template.deadlineDate)
      ? (template.deadlineDate < untilDateKey ? template.deadlineDate : untilDateKey)
      : untilDateKey;
    const dateKey = dateKeyOffset(0);
    if (dateKey <= startDateKey || dateKey > endDateKey || !repeatsOnDate(template, dateKey)) return;
    const alreadyExists = template.repeatExcludedDates.includes(dateKey) || tasks.some(task =>
      task.repeatSeriesId === template.id && task.scheduledDate === dateKey
    );
    if (!alreadyExists) {
      tasks.push(cloneRecurringOccurrence(template, dateKey));
      changed = true;
    }
  });
  if (changed) saveTasks();
}

function getContainerTasks(projectId) {
  if (isProjectCompleted(projectId)) return [];
  return tasks.filter(task => {
    if (task.projectId !== projectId) return false;
    if (!isRecurringTask(task) || isCurrentRecurringTask(task)) return true;
    return task.repeatDaily && task.repeatSeriesId === task.id &&
      !tasks.some(current => current.repeatSeriesId === task.id && isCurrentRecurringTask(current));
  });
}

function getTasksForView(view = activeView) {
  const todayKey = dateKeyOffset(0);
  const tomorrowKey = dateKeyOffset(1);
  const endOfWeekKey = dateKeyOffset(6);
  materializeRecurringTasks(todayKey);
  if (view === "project") return getContainerTasks(activeProjectId);
  if (view === "tasks") return getContainerTasks(null);
  return tasks.filter(task => {
    if (isProjectCompleted(task.projectId)) return false;
    if (isRecurringTask(task)) {
      if (view === "completed") {
        return task.done && (task.scheduledDate < todayKey || isCurrentRecurringTask(task));
      }
      if (!isCurrentRecurringTask(task)) return false;
    }
    switch (view) {
      case "today": return task.scheduledDate === todayKey;
      case "tomorrow": return task.scheduledDate === tomorrowKey;
      case "week": return isValidDateKey(task.scheduledDate) && task.scheduledDate >= todayKey && task.scheduledDate <= endOfWeekKey;
      case "planned": return !task.done && isValidDateKey(task.scheduledDate) && task.scheduledDate >= todayKey;
      case "completed": return task.done;
      default: return true;
    }
  });
}

function getVisibleTasks() {
  const query = taskSearchQuery.trim().toLocaleLowerCase("pt-BR");
  return getTasksForView().filter(task => {
    if (!query) return true;
    const projectName = projects.find(project => project.id === task.projectId)?.name || "";
    return task.name.toLocaleLowerCase("pt-BR").includes(query) ||
      projectName.toLocaleLowerCase("pt-BR").includes(query) ||
      task.subtasks.some(subtask => subtask.name.toLocaleLowerCase("pt-BR").includes(query));
  });
}

function getTaskEstimate(taskListForView) {
  return taskListForView
    .filter(task => !task.done)
    .reduce((total, task) => total + task.plannedPomos * task.focusDurationMinutes * 60, 0);
}

function getRemainingTaskEstimate(taskList) {
  return taskList.filter(task => !task.done).reduce((total, task) => {
    const completedPomos = task.subtasks.reduce((sum, subtask) => sum + subtask.pomos, task.pomos);
    const partial = task.subtasks.reduce((sum, subtask) => sum + (subtask.partialFocusSeconds || 0), task.partialFocusSeconds || 0);
    return total + Math.max(0, Math.max(0, task.plannedPomos - completedPomos) * task.focusDurationMinutes * 60 - partial);
  }, 0);
}

function getProjectSummaryTasks(projectTasks, todayKey, weekEndKey) {
  return projectTasks.filter(task => {
    const template = task.repeatSeriesId && findTask(task.repeatSeriesId);
    if (!isRecurringTask(task)) return true;
    if (task.done && task.scheduledDate <= todayKey) return true;
    if (!template || !template.repeatDaily) {
      return task.repeatArchived === true && task.scheduledDate >= todayKey;
    }
    const last = template.deadlineDate || weekEndKey;
    return task.scheduledDate >= todayKey && task.scheduledDate <= last &&
      task.scheduledDate >= template.repeatStartDate && repeatsOnDate(template, task.scheduledDate);
  });
}

function getProjectedProjectOccurrences(projectTasks, todayKey, weekEndKey) {
  let count = 0;
  let seconds = 0;
  projectTasks.filter(task => task.repeatDaily && task.repeatSeriesId === task.id).forEach(template => {
    const start = template.repeatStartDate || template.scheduledDate;
    if (!isValidDateKey(start)) return;
    const first = nextDateKey(start) > todayKey ? nextDateKey(start) : todayKey;
    const last = template.deadlineDate || weekEndKey;
    if (first > last) return;
    const days = dateKeyDayNumber(last) - dateKeyDayNumber(first) + 1;
    const firstWeekday = dateFromKey(first).getDay();
    let matchingDays = Math.floor(days / 7) * template.repeatDays.length;
    for (let offset = 0; offset < days % 7; offset += 1) {
      if (template.repeatDays.includes((firstWeekday + offset) % 7)) matchingDays += 1;
    }
    const existingDates = new Set(tasks.filter(task =>
      task.repeatSeriesId === template.id &&
      isValidDateKey(task.scheduledDate) &&
      task.scheduledDate >= first && task.scheduledDate <= last &&
      repeatsOnDate(template, task.scheduledDate)
    ).map(task => task.scheduledDate));
    const excludedDates = new Set(template.repeatExcludedDates.filter(date =>
      date >= first && date <= last && repeatsOnDate(template, date) && !existingDates.has(date)
    ));
    const missing = Math.max(0, matchingDays - existingDates.size - excludedDates.size);
    count += missing;
    seconds += missing * template.plannedPomos * template.focusDurationMinutes * 60;
  });
  return { count, seconds };
}

function updateTaskInputPlaceholder() {
  const projectId = newTaskProjectOverride === undefined
    ? getDefaultNewTaskProject()
    : newTaskProjectOverride;
  const projectName = projects.find(project => project.id === projectId)?.name || "Tarefas";
  taskInput.placeholder = `Adicionar uma tarefa em "${projectName}"... Aperte Enter para salvar`;
}

function updateDashboardSummary() {
  const visibleTasks = getTasksForView();
  const todayKey = dateKeyOffset(0);
  const tomorrowKey = dateKeyOffset(1);
  const weekEndKey = dateKeyOffset(6);
  const isProject = activeView === "project";
  const isDailyProject = isProject && projectSummaryPeriod === "daily";
  const projectTasks = isProject ? tasks.filter(task => task.projectId === activeProjectId) : [];
  const availableTasks = visibleTasks.filter(task =>
    !isRecurringTask(task) || isCurrentRecurringTask(task)
  );
  const summaryTasks = isDailyProject
    ? availableTasks.filter(task => task.scheduledDate === todayKey)
    : isProject ? getProjectSummaryTasks(projectTasks, todayKey, weekEndKey)
      : activeView === "tasks" ? availableTasks : visibleTasks;
  const projected = isProject && !isDailyProject
    ? getProjectedProjectOccurrences(projectTasks, todayKey, weekEndKey)
    : { count: 0, seconds: 0 };
  const remainingTasks = summaryTasks.filter(task => !task.done);
  const completedTasks = isDailyProject
    ? availableTasks.filter(task => task.done && (Number.isFinite(task.completedAt)
      ? localDateKey(new Date(task.completedAt)) === todayKey
      : task.scheduledDate === todayKey))
    : summaryTasks.filter(task => task.done);
  const relevantSession = session => {
    const key = localDateKey(new Date(session.completedAt));
    if (isProject) {
      return (!isDailyProject || key === todayKey) &&
        sessionProjectId(session) === activeProjectId;
    }
    if (activeView === "tasks") {
      return sessionProjectId(session) === null && Boolean(session.taskId);
    }
    if (activeView === "today") return key === todayKey;
    if (activeView === "tomorrow") return key === tomorrowKey;
    if (activeView === "week") return key >= todayKey && key <= weekEndKey;
    if (activeView === "planned") return key >= todayKey;
    return true;
  };
  const secondsElapsed = studySessions
    .filter(relevantSession)
    .reduce((total, session) => total + session.durationSeconds, 0);

  estimatedTime.textContent = Math.round(
    ((isProject ? getRemainingTaskEstimate(summaryTasks) : getTaskEstimate(summaryTasks)) + projected.seconds) / 60
  );
  pendingCount.textContent = remainingTasks.length + projected.count;
  elapsedTime.textContent = Math.round(secondsElapsed / 60);
  completedTaskCount.textContent = completedTasks.length;

  const labels = {
    today: ["Hoje", "Tarefas de hoje"],
    tomorrow: ["Amanhã", "Tarefas de amanhã"],
    week: ["Esta Semana", "Tarefas desta semana"],
    planned: ["Planejado", "Tarefas planejadas"],
    completed: ["Concluído", "Tarefas concluídas"],
    tasks: ["Tarefas", "Tarefas sem projeto"],
    project: [
      projects.find(project => project.id === activeProjectId)?.name || "Projeto",
      `Tarefas de ${projects.find(project => project.id === activeProjectId)?.name || "projeto"}`
    ]
  };
  const [heading, taskHeading] = labels[activeView] || labels.today;
  projectSummaryScope.hidden = !isProject;
  summaryScopeButtons.forEach(button =>
    button.setAttribute("aria-pressed", String(button.dataset.summaryScope === projectSummaryPeriod))
  );
  const projectRepeats = projectTasks.filter(task => task.repeatDaily && task.repeatSeriesId === task.id);
  projectSummaryNote.hidden = !isProject || isDailyProject || projectRepeats.length === 0;
  projectSummaryNote.textContent = projectRepeats.some(task => !task.deadlineDate)
    ? "Repetições sem prazo: próximos 7 dias. Com prazo: até a data limite. Só é possível iniciar nos dias selecionados."
    : "O total inclui as repetições até a data limite. Só é possível iniciar nos dias selecionados.";
  estimatedTimeLabel.textContent = isProject && !isDailyProject ? "Tempo restante" : "Prazo estimado";
  pageTitle.textContent = heading;
  renameProjectButton.hidden = activeView !== "project";
  dayHeadingMark.hidden = activeView === "project";
  tasksTitle.textContent = `${taskHeading}.`;
  summaryPanel.setAttribute("aria-label", `Resumo${isProject ? ` ${isDailyProject ? "diário" : "geral"}` : ""}: ${heading}`);
  dateLabel.textContent = activeView === "today"
    ? new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" })
      .format(new Date()).toLocaleUpperCase("pt-BR")
    : activeView === "project" ? "PROJETO" : "POMODOROS AGENDADOS";
  updateTaskInputPlaceholder();
}

function updateSidebarMeta() {
  const summarize = list => `${Math.round(getTaskEstimate(list.filter(task =>
    !isRecurringTask(task) || isCurrentRecurringTask(task)
  )) / 60)}m  ${list.length}`;
  todaySidebarMeta.textContent = summarize(getTasksForView("today"));
  tomorrowSidebarMeta.textContent = summarize(getTasksForView("tomorrow"));
  plannedSidebarMeta.textContent = summarize(getTasksForView("planned"));
  tasksSidebarMeta.textContent = summarize(getContainerTasks(null));
  renderProjects();
}

function getLastSevenDays() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));
    return {
      date,
      key: localDateKey(date),
      label: index === 6
        ? "hoje"
        : new Intl.DateTimeFormat("pt-BR", { weekday: "short" })
          .format(date)
          .replace(".", "")
    };
  });
}

function formatDuration(seconds) {
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes === 0 ? `${hours} h` : `${hours} h ${remainingMinutes} min`;
}

function createSvgElement(tagName, attributes = {}) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tagName);
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
}

function renderChartAxes(svg, maxValue, formatTick) {
  const top = 18;
  const bottom = 200;
  const left = 46;
  const right = 672;
  const intervalCount = 4;
  for (let index = 0; index <= intervalCount; index += 1) {
    const value = maxValue * (index / intervalCount);
    const y = bottom - (value / maxValue) * (bottom - top);
    svg.append(createSvgElement("line", {
      x1: left,
      x2: right,
      y1: y,
      y2: y,
      class: "chart-grid-line"
    }));
    const label = createSvgElement("text", {
      x: left - 9,
      y: y + 3,
      "text-anchor": "end",
      class: "chart-axis-label"
    });
    label.textContent = formatTick(value);
    svg.append(label);
  }
  return { top, bottom, left, right, plotHeight: bottom - top };
}

function renderBarChart(svg, days, values) {
  svg.replaceChildren();
  svg.setAttribute(
    "aria-label",
    `Gráfico de barras com sessões de foco concluídas por dia nos últimos 7 dias: ${days.map((day, index) => `${day.label}, ${values[index]}`).join("; ")}.`
  );
  const maxValue = Math.max(4, Math.ceil(Math.max(...values) / 4) * 4);
  const plot = renderChartAxes(svg, maxValue, value => String(Math.round(value)));
  const step = (plot.right - plot.left) / (days.length - 1);
  const barWidth = 34;

  days.forEach((day, index) => {
    const value = values[index];
    const height = (value / maxValue) * plot.plotHeight;
    const x = plot.left + step * index - barWidth / 2;
    const y = plot.bottom - height;
    const bar = createSvgElement("rect", {
      x,
      y,
      width: barWidth,
      height: Math.max(height, value > 0 ? 2 : 0),
      rx: 5,
      class: `chart-bar${index === days.length - 1 ? " is-today" : ""}`
    });
    const title = createSvgElement("title");
    title.textContent = `${day.label}: ${value} ${value === 1 ? "sessão" : "sessões"}`;
    bar.append(title);
    svg.append(bar);

    if (value > 0) {
      const valueLabel = createSvgElement("text", {
        x: plot.left + step * index,
        y: Math.max(y - 7, plot.top + 10),
        "text-anchor": "middle",
        class: "chart-bar-label"
      });
      valueLabel.textContent = value;
      svg.append(valueLabel);
    }

    const dayLabel = createSvgElement("text", {
      x: plot.left + step * index,
      y: 222,
      "text-anchor": "middle",
      class: "chart-x-label"
    });
    dayLabel.textContent = day.label;
    svg.append(dayLabel);
  });
}

function renderHoursChart(svg, days, values) {
  svg.replaceChildren();
  svg.setAttribute(
    "aria-label",
    `Gráfico de linha com horas estudadas por dia nos últimos 7 dias: ${days.map((day, index) => `${day.label}, ${values[index].toLocaleString("pt-BR", { maximumFractionDigits: 2 })} horas`).join("; ")}.`
  );
  const maxValue = Math.max(1, Math.ceil(Math.max(...values)));
  const plot = renderChartAxes(svg, maxValue, value =>
    value < 1
      ? `${Math.round(value * 60)}m`
      : `${value.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}h`
  );
  const step = (plot.right - plot.left) / (days.length - 1);
  const points = values.map((value, index) => ({
    x: plot.left + step * index,
    y: plot.bottom - (value / maxValue) * plot.plotHeight
  }));
  const line = createSvgElement("polyline", {
    points: points.map(point => `${point.x},${point.y}`).join(" "),
    class: "chart-line"
  });
  svg.append(line);

  days.forEach((day, index) => {
    const point = points[index];
    const circle = createSvgElement("circle", {
      cx: point.x,
      cy: point.y,
      r: 5,
      class: `chart-point${index === days.length - 1 ? " is-today" : ""}`
    });
    const title = createSvgElement("title");
    title.textContent = `${day.label}: ${values[index].toLocaleString("pt-BR", { maximumFractionDigits: 2 })} ${values[index] === 1 ? "hora" : "horas"}`;
    circle.append(title);
    svg.append(circle);

    const dayLabel = createSvgElement("text", {
      x: point.x,
      y: 222,
      "text-anchor": "middle",
      class: "chart-x-label"
    });
    dayLabel.textContent = day.label;
    svg.append(dayLabel);
  });
}

function themeKeyOf(session) {
  return session.taskId || "none";
}

function getStatThemes() {
  const themes = new Map(tasks.map(task => [task.id, task.name]));
  studySessions.forEach(session => {
    const key = themeKeyOf(session);
    if (!themes.has(key)) themes.set(key, key === "none" ? "Sem tema" : session.taskName || "Tema removido");
  });
  return themes;
}

function renderThemePanel(themes, scoped) {
  statsThemePanel.hidden = statsScope !== "theme";
  if (statsScope !== "theme") return;

  if (!themes.has(statsThemeKey)) statsThemeKey = themes.keys().next().value || null;
  statsThemeChips.replaceChildren();
  themes.forEach((name, key) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "theme-chip";
    chip.textContent = name;
    chip.setAttribute("aria-pressed", String(key === statsThemeKey));
    chip.addEventListener("click", () => {
      statsThemeKey = key;
      renderStatistics();
    });
    statsThemeChips.append(chip);
  });

  statsBreakdown.replaceChildren();
  if (!statsThemeKey) {
    statsBreakdownTitle.textContent = "Nenhum tema ainda";
    return;
  }
  statsBreakdownTitle.textContent = `${themes.get(statsThemeKey)} · por subtarefa (total)`;
  const rows = new Map();
  scoped.forEach(session => {
    const key = session.subtaskId || "direct";
    const row = rows.get(key) || { name: session.subtaskName || "Sem subtarefa", sessions: 0, seconds: 0 };
    row.sessions += sessionPomodoroCount(session);
    row.seconds += session.durationSeconds;
    rows.set(key, row);
  });
  if (rows.size === 0) {
    const empty = document.createElement("li");
    empty.className = "breakdown-empty";
    empty.textContent = "Nenhuma sessão registrada neste tema ainda.";
    statsBreakdown.append(empty);
    return;
  }
  rows.forEach(row => {
    const item = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = row.name;
    const value = document.createElement("strong");
    value.textContent = `${row.sessions} 🍅 · ${formatDuration(row.seconds)}`;
    item.append(name, value);
    statsBreakdown.append(item);
  });
}

function renderStatistics() {
  const days = getLastSevenDays();
  const totalsByDay = new Map(days.map(day => [day.key, { sessions: 0, seconds: 0 }]));
  const themes = getStatThemes();
  const scoped = statsScope === "theme"
    ? studySessions.filter(session => themeKeyOf(session) === statsThemeKey)
    : studySessions;
  renderThemePanel(themes, scoped);

  const todayKey = days[days.length - 1].key;
  completedCount.textContent = studySessions.filter(
    session => localDateKey(new Date(session.completedAt)) === todayKey
  ).reduce((total, session) => total + sessionPomodoroCount(session), 0);

  scoped.forEach(session => {
    const key = localDateKey(new Date(session.completedAt));
    const dayTotal = totalsByDay.get(key);
    if (!dayTotal) return;
    dayTotal.sessions += sessionPomodoroCount(session);
    dayTotal.seconds += session.durationSeconds;
  });

  const todayTotal = totalsByDay.get(todayKey);
  const weekSeconds = [...totalsByDay.values()].reduce((total, day) => total + day.seconds, 0);
  const weekSessions = [...totalsByDay.values()].reduce((total, day) => total + day.sessions, 0);
  todayStudyTime.textContent = formatDuration(todayTotal.seconds);
  weekSessionCount.textContent = weekSessions;
  weekStudyTime.textContent = formatDuration(weekSeconds);

  renderBarChart(
    sessionsChart,
    days,
    days.map(day => totalsByDay.get(day.key).sessions)
  );
  renderHoursChart(
    hoursChart,
    days,
    days.map(day => totalsByDay.get(day.key).seconds / 3600)
  );
}

function loadProjects() {
  try {
    const storedProjects = JSON.parse(localStorage.getItem(PROJECTS_STORAGE_KEY) || "[]");
    if (!Array.isArray(storedProjects)) return [];
    return storedProjects
      .filter(project => project && typeof project.id === "string" && typeof project.name === "string" && project.name.trim())
      .map((project, index) => ({
        id: project.id,
        name: project.name.trim(),
        color: PROJECT_COLORS.some(([color]) => color === project.color)
          ? project.color
          : LEGACY_PROJECT_COLORS[index % LEGACY_PROJECT_COLORS.length],
        completed: project.completed === true
      }));
  } catch (error) {
    console.error("Não foi possível carregar seus projetos salvos.", error);
    return [];
  }
}

function saveProjects(nextProjects = projects) {
  try {
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(nextProjects));
    return true;
  } catch (error) {
    console.error("Não foi possível salvar seus projetos.", error);
    return false;
  }
}

function recordStudySession() {
  const target = findTarget(activeTaskId);
  const focusDurationSeconds = timerDurationSeconds;
  studySessions.push({
    id: crypto.randomUUID(),
    completedAt: Date.now(),
    durationSeconds: focusDurationSeconds,
    ...(target && {
      taskId: target.task.id,
      taskName: target.task.name,
      projectId: target.task.projectId,
      ...(target.subtask && { subtaskId: target.subtask.id, subtaskName: target.subtask.name })
    })
  });
  completedSessions += 1;
  if (target) {
    const entry = target.subtask || target.task;
    const repeatToday = isRecurringTask(target.task) && isCurrentRecurringTask(target.task);
    if (!entry.done || repeatToday) {
      if (repeatToday) {
        const total = target.task.subtasks.reduce((sum, subtask) => sum + subtask.pomos, target.task.pomos);
        if (!target.task.done && !entry.done &&
            (target.subtask ? entry.pomos < entry.goal : total < target.task.plannedPomos)) {
          entry.pomos = (entry.pomos || 0) + 1;
        }
      } else {
        entry.pomos = (entry.pomos || 0) + 1;
      }
      const total = target.task.subtasks.reduce((sum, subtask) => sum + subtask.pomos, target.task.pomos);
      if (entry.partialFocusSeconds > 0 &&
          (total >= target.task.plannedPomos || (target.subtask && entry.pomos >= entry.goal))) {
        entry.excessFocusSeconds = (entry.excessFocusSeconds || 0) + entry.partialFocusSeconds;
        entry.partialFocusSeconds = 0;
      }
      entry.seconds = (entry.seconds || 0) + focusDurationSeconds;
      saveTasks();
    }
  }
  saveStudySessions();
  renderTasks();
  renderStatistics();
  updateCycle();
}

function saveCountUpDraft() {
  try {
    localStorage.setItem(COUNT_UP_DRAFT_KEY, JSON.stringify(countUpDraft));
    return true;
  } catch (error) {
    console.error("Não foi possível guardar a contagem em andamento.", error);
    window.alert("Não foi possível guardar a contagem. Verifique o armazenamento do navegador.");
    return false;
  }
}

function commitCountUpDraft(draft) {
  const nextTasks = JSON.parse(JSON.stringify(tasks));
  const task = nextTasks.find(current => current.id === draft.taskId);
  const entry = task && (draft.subtaskId
    ? task.subtasks.find(current => current.id === draft.subtaskId)
    : task);
  let pomodoroCount = 0;
  if (entry) {
    const totalPomos = task.subtasks.reduce((sum, subtask) => sum + subtask.pomos, task.pomos);
    const available = Math.max(0, Math.min(
      task.plannedPomos - totalPomos,
      draft.subtaskId ? entry.goal - entry.pomos : task.plannedPomos - totalPomos
    ));
    const partial = Math.max(0, entry.partialFocusSeconds || 0);
    const credited = Math.min(draft.elapsedSeconds, Math.max(0, available * draft.focusSeconds - partial));
    const progress = partial + credited;
    pomodoroCount = Math.min(available, Math.floor(progress / draft.focusSeconds));
    entry.pomos += pomodoroCount;
    entry.partialFocusSeconds = available > pomodoroCount ? progress % draft.focusSeconds : 0;
    entry.excessFocusSeconds = (entry.excessFocusSeconds || 0) + draft.elapsedSeconds - credited;
    entry.seconds += draft.elapsedSeconds;
  } else if (!draft.taskId) {
    pomodoroCount = Math.floor(draft.elapsedSeconds / draft.focusSeconds);
  }
  const nextSessions = draft.elapsedSeconds > 0 ? [...studySessions, {
    id: draft.id,
    completedAt: draft.completedAt,
    durationSeconds: draft.elapsedSeconds,
    pomodoroCount,
    ...(draft.taskId && {
      taskId: draft.taskId,
      taskName: draft.taskName,
      projectId: draft.projectId,
      ...(draft.subtaskId && { subtaskId: draft.subtaskId, subtaskName: draft.subtaskName })
    })
  }] : studySessions;
  let previousTasks;
  let previousSessions;
  try {
    previousTasks = localStorage.getItem(STORAGE_KEY);
    previousSessions = localStorage.getItem(STUDY_SESSIONS_KEY);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
    localStorage.setItem(STUDY_SESSIONS_KEY, JSON.stringify(nextSessions));
    localStorage.removeItem(COUNT_UP_DRAFT_KEY);
  } catch (error) {
    console.error("Não foi possível salvar a contagem crescente.", error);
    try {
      if (previousTasks === null) localStorage.removeItem(STORAGE_KEY);
      else if (previousTasks !== undefined) localStorage.setItem(STORAGE_KEY, previousTasks);
      if (previousSessions === null) localStorage.removeItem(STUDY_SESSIONS_KEY);
      else if (previousSessions !== undefined) localStorage.setItem(STUDY_SESSIONS_KEY, previousSessions);
    } catch (restoreError) {
      console.error("Não foi possível restaurar os dados anteriores.", restoreError);
      window.alert("Não foi possível salvar nem restaurar os dados. Verifique o armazenamento do navegador.");
      return false;
    }
    window.alert("Não foi possível salvar a contagem. Verifique o armazenamento do navegador e tente novamente.");
    return false;
  }
  tasks = nextTasks;
  studySessions = nextSessions;
  completedSessions = studySessions.reduce((total, session) => total + sessionPomodoroCount(session), 0);
  return true;
}

function recoverCountUpDraft() {
  let draft;
  try {
    const saved = localStorage.getItem(COUNT_UP_DRAFT_KEY);
    if (!saved) return;
    draft = JSON.parse(saved);
    if (!draft || typeof draft.id !== "string" ||
        !Number.isInteger(draft.elapsedSeconds) || draft.elapsedSeconds < 0 ||
        !Number.isFinite(draft.focusSeconds) || draft.focusSeconds <= 0 ||
        !Number.isFinite(draft.completedAt)) {
      throw new Error("Dados da contagem crescente inválidos.");
    }
  } catch (error) {
    console.error("Não foi possível recuperar a contagem crescente.", error);
    window.alert("Não foi possível recuperar a contagem salva. Verifique o armazenamento do navegador.");
    countUpRecoveryBlocked = true;
    return;
  }
  if (!commitCountUpDraft(draft)) countUpRecoveryBlocked = true;
}

function loadTasks() {
  try {
    const storedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(storedTasks)) return [];
    return storedTasks
      .filter(task =>
        task &&
        typeof task.id === "string" &&
        typeof task.name === "string" &&
        typeof task.done === "boolean"
      )
      .map(task => ({
        ...task,
        scheduledDate: task.scheduledDate === null
          ? null
          : isValidDateKey(task.scheduledDate) ? task.scheduledDate : localDateKey(new Date()),
        projectId: typeof task.projectId === "string" && projects.some(project => project.id === task.projectId)
          ? task.projectId
          : null,
        plannedPomos: Number.isFinite(task.plannedPomos) && task.plannedPomos >= 1
          ? Math.min(MAX_POMODORO_GOAL, Math.floor(task.plannedPomos))
          : 1,
        focusDurationMinutes: Number.isFinite(task.focusDurationMinutes) && task.focusDurationMinutes >= 1
          ? Math.min(90, Math.floor(task.focusDurationMinutes))
          : modes.focus.duration / 60,
        repeatDaily: task.repeatDaily === true,
        repeatDays: Array.isArray(task.repeatDays)
          ? [...new Set(task.repeatDays.filter(day => Number.isInteger(day) && day >= 0 && day <= 6))].sort((a, b) => a - b)
          : task.repeatDaily === true ? [0, 1, 2, 3, 4, 5, 6] : [],
        repeatExcludedDates: Array.isArray(task.repeatExcludedDates)
          ? task.repeatExcludedDates.filter(isValidDateKey)
          : [],
        repeatSeriesId: typeof task.repeatSeriesId === "string"
          ? task.repeatSeriesId
          : task.repeatDaily === true ? task.id : null,
        repeatStartDate: isValidDateKey(task.repeatStartDate)
          ? task.repeatStartDate
          : isValidDateKey(task.scheduledDate) ? task.scheduledDate : null,
        deadlineDate: Object.prototype.hasOwnProperty.call(task, "deadlineDate")
          ? (isValidDateKey(task.deadlineDate) ? task.deadlineDate : null)
          : isValidDateKey(task.repeatUntil) ? task.repeatUntil : null,
        isRepeatOccurrence: task.isRepeatOccurrence === true,
        reminderAt: typeof task.reminderAt === "string" && Number.isFinite(new Date(task.reminderAt).getTime())
          ? task.reminderAt
          : null,
        reminderSent: task.reminderSent === true,
        notes: typeof task.notes === "string" ? task.notes : "",
        pomos: Number.isFinite(task.pomos) && task.pomos >= 0 ? task.pomos : 0,
        seconds: Number.isFinite(task.seconds) && task.seconds >= 0 ? task.seconds : 0,
        subtasks: Array.isArray(task.subtasks)
          ? task.subtasks
            .filter(subtask =>
              subtask &&
              typeof subtask.id === "string" &&
              typeof subtask.name === "string" &&
              typeof subtask.done === "boolean" &&
              Number.isFinite(subtask.goal) && subtask.goal >= 1 &&
              Number.isFinite(subtask.pomos) && subtask.pomos >= 0
            )
            .map(subtask => ({
              ...subtask,
              seconds: Number.isFinite(subtask.seconds) && subtask.seconds >= 0
                ? subtask.seconds
                : subtask.pomos * (task.focusDurationMinutes || modes.focus.duration / 60) * 60
            }))
          : []
      }));
  } catch (error) {
    console.error("Não foi possível carregar suas tarefas salvas.", error);
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Não foi possível salvar suas tarefas.", error);
  }
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remainder = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function renderMiniTimerDigits(time) {
  if (miniTimerDigits.dataset.time === time) return;
  const segments = [
    "M5 1h16l-3 3H8z", "M22 3v18l-3 3-1-3V7z",
    "M22 27v18l-4-4V27l1-3z", "M5 47h16l-3-3H8z",
    "M4 27v18l4-4V27l-1-3z", "M4 3v18l3 3 1-3V7z",
    "M5 24l3-3h10l3 3-3 3H8z"
  ];
  const digits = ["012345", "12", "01643", "01623", "5612", "05623", "056234", "012", "0123456", "012356"];
  const svgNamespace = "http://www.w3.org/2000/svg";
  const elements = [];
  let x = 0;
  for (const character of time) {
    if (character === ":") {
      for (const y of [15, 33]) {
        const dot = document.createElementNS(svgNamespace, "circle");
        dot.setAttribute("cx", String(x + 4));
        dot.setAttribute("cy", String(y));
        dot.setAttribute("r", "2");
        elements.push(dot);
      }
      x += 12;
      continue;
    }
    const digit = document.createElementNS(svgNamespace, "g");
    digit.setAttribute("transform", `translate(${x} 0)`);
    for (const segment of digits[Number(character)]) {
      const path = document.createElementNS(svgNamespace, "path");
      path.setAttribute("d", segments[Number(segment)]);
      digit.append(path);
    }
    elements.push(digit);
    x += 28;
  }
  miniTimerDigits.setAttribute("viewBox", `0 0 ${x - 2} 48`);
  miniTimerDigits.replaceChildren(...elements);
  miniTimerDigits.dataset.time = time;
}

function updateFlipCard(card, value) {
  const previous = card.dataset.value;
  if (previous === value) return;
  card.dataset.value = value;
  card.style.setProperty("--flip-scale", Math.max(1, value.length / 2));
  const top = card.querySelector(".flip-top span");
  const bottom = card.querySelector(".flip-bottom span");
  card.classList.remove("is-flipping");
  top.textContent = value;
  if (previous === undefined || document.fullscreenElement !== focusFullscreenContainer ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    bottom.textContent = value;
    return;
  }
  bottom.textContent = previous;
  card.querySelector(".flip-flap-top span").textContent = previous;
  card.querySelector(".flip-flap-bottom span").textContent = value;
  void card.offsetWidth;
  card.classList.add("is-flipping");
}

function renderTimer() {
  const totalSeconds = timerDurationSeconds;
  const countingUp = timerDirection === "up" && activeMode === "focus";
  const progress = countingUp ? (remainingSeconds % totalSeconds) / totalSeconds : 1 - remainingSeconds / totalSeconds;
  const circumference = 2 * Math.PI * 100;
  const timeLabel = countingUp ? `${formatTime(remainingSeconds)} decorridos` : `${Math.ceil(remainingSeconds / 60)} minutos restantes`;
  timeValue.textContent = formatTime(remainingSeconds);
  timeValue.setAttribute("aria-label", timeLabel);
  focusTime.textContent = formatTime(remainingSeconds);
  focusTime.setAttribute("aria-label", timeLabel);
  miniTimerTime.textContent = formatTime(remainingSeconds);
  miniTimerTime.setAttribute("aria-label", timeLabel);
  renderMiniTimerDigits(formatTime(remainingSeconds));
  const [minutes, seconds] = formatTime(remainingSeconds).split(":");
  flipClock.setAttribute("aria-label", timeLabel);
  updateFlipCard(flipMinutes, minutes);
  updateFlipCard(flipSeconds, seconds);
  timerProgress.style.strokeDasharray = `${circumference}`;
  timerProgress.style.strokeDashoffset = `${circumference * progress}`;
  focusRingProgress.style.strokeDasharray = `${circumference}`;
  focusRingProgress.style.strokeDashoffset = `${circumference * (1 - progress)}`;
  timerCaption.textContent = modes[activeMode].caption;
  timerHint.textContent = modes[activeMode].hint;
  focusModeCaption.textContent = activeMode === "focus" ? "Foco" : activeMode === "short" ? "Pausa curta" : "Pausa longa";
  miniTimerCaption.textContent = focusModeCaption.textContent;
  document.title = intervalId
    ? `${formatTime(remainingSeconds)} — ${modes[activeMode].caption.toLowerCase()} | foco.`
    : "Foco — Pomodoro para estudos";
}

function setRunning(isRunning) {
  startButton.classList.toggle("is-running", isRunning);
  const label = isRunning
    ? "Pausar temporizador"
    : activeMode === "focus" ? "Começar foco" : "Começar pausa";
  startButton.setAttribute("aria-label", label);
  startLabel.textContent = isRunning ? "Pausar" : label;
  startIcon.innerHTML = isRunning
    ? '<path d="M6 5.5h2.5v9H6zM11.5 5.5H14v9h-2.5z" fill="currentColor"/>'
    : '<path d="M6.5 4.8v10.4a.8.8 0 0 0 1.2.7l8-5.2a.8.8 0 0 0 0-1.4l-8-5.2a.8.8 0 0 0-1.2.7Z" fill="currentColor"/>';
  focusStartLabel.textContent = isRunning ? "Pausar" : label;
  focusStartButton.setAttribute("aria-label", label);
  focusStartIcon.textContent = isRunning ? "Ⅱ" : "▶";
  miniTimerToggle.setAttribute("aria-label", label);
  miniTimerToggle.title = label;
  miniTimerToggle.textContent = isRunning ? "Ⅱ" : "▶";
  flipToggle.setAttribute("aria-label", label);
  flipToggle.title = label;
  flipToggle.textContent = isRunning ? "Ⅱ" : "▶";
  timerDirectionButton.disabled = timerStarted;
  timerDirectionButton.title = timerStarted ? "Finalize ou reinicie o temporizador para alterar o modo." : "";
  focusFinishButton.hidden = !(timerStarted && timerDirection === "up" && activeMode === "focus");
  flipFinish.hidden = focusFinishButton.hidden;
  const resetLabel = focusFinishButton.hidden ? "Reiniciar temporizador" : "Finalizar e salvar";
  miniTimerReset.setAttribute("aria-label", resetLabel);
  miniTimerReset.title = resetLabel;
  resetButton.setAttribute("aria-label", resetLabel);
  resetButton.title = resetLabel;
  if (focusScreen.open) renderFocusOverview(isRunning);
}

function stopTimer() {
  if (intervalId !== null) {
    if (timerDirection === "up" && activeMode === "focus" && countUpDraft) {
      remainingSeconds = Math.max(0, Math.floor((Date.now() - deadline) / 1000));
      countUpDraft.elapsedSeconds = remainingSeconds;
      countUpDraft.completedAt = Date.now();
      saveCountUpDraft();
    }
    window.clearInterval(intervalId);
    intervalId = null;
  }
  deadline = null;
  setRunning(false);
  renderTimer();
}

function selectMode(mode) {
  if (!modes[mode]) return;
  if (timerDirection === "up" && timerStarted) {
    window.alert("Finalize a contagem antes de trocar o modo.");
    return;
  }
  stopTimer();
  timerStarted = false;
  activeMode = mode;
  timerDurationSeconds = getModeDuration(mode);
  remainingSeconds = timerDirection === "up" && mode === "focus" ? 0 : timerDurationSeconds;
  setRunning(false);
  modeButtons.forEach(button => {
    const selected = button.dataset.mode === mode;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  renderTimer();
}

function completeTimer() {
  stopTimer();
  timerStarted = false;
  remainingSeconds = 0;
  renderTimer();

  if (activeMode === "focus") {
    recordStudySession();
    const nextBreak = completedSessions % 4 === 0 ? "long" : "short";
    selectMode(nextBreak);
    timerHint.textContent = nextBreak === "long"
      ? "ciclo completo — hora de descansar"
      : "bom trabalho — hora de respirar";
  } else {
    selectMode("focus");
    timerHint.textContent = "pausa concluída — pronto para focar?";
  }
}

function tick() {
  refreshDayIfNeeded();
  if (intervalId === null) return;
  const countingUp = timerDirection === "up" && activeMode === "focus";
  remainingSeconds = countingUp
    ? Math.max(0, Math.floor((Date.now() - deadline) / 1000))
    : Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  renderTimer();
  if (!countingUp && remainingSeconds === 0) completeTimer();
}

function toggleTimer() {
  refreshDayIfNeeded();
  if (countUpRecoveryBlocked) {
    window.alert("Resolva o problema de armazenamento e recarregue a página antes de iniciar outra contagem.");
    return;
  }
  const countingUp = timerDirection === "up" && activeMode === "focus";
  if (intervalId !== null) {
    if (!countingUp) remainingSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    stopTimer();
    return;
  }

  if (countingUp && !countUpDraft) {
    const target = findTarget(activeTaskId);
    countUpDraft = {
      id: crypto.randomUUID(),
      elapsedSeconds: 0,
      completedAt: Date.now(),
      focusSeconds: timerDurationSeconds,
      ...(target && {
        taskId: target.task.id,
        taskName: target.task.name,
        projectId: target.task.projectId,
        ...(target.subtask && { subtaskId: target.subtask.id, subtaskName: target.subtask.name })
      })
    };
    if (!saveCountUpDraft()) {
      countUpDraft = null;
      return;
    }
  }
  if (!countingUp && remainingSeconds === 0) {
    timerDurationSeconds = getModeDuration(activeMode);
    remainingSeconds = timerDurationSeconds;
  }
  timerStarted = true;
  deadline = countingUp ? Date.now() - remainingSeconds * 1000 : Date.now() + remainingSeconds * 1000;
  intervalId = window.setInterval(tick, 250);
  setRunning(true);
  renderTimer();
}

function finishCountUp() {
  if (!countUpDraft) return true;
  stopTimer();
  countUpDraft.elapsedSeconds = remainingSeconds;
  countUpDraft.completedAt = Date.now();
  if (!saveCountUpDraft() || !commitCountUpDraft(countUpDraft)) return false;
  countUpDraft = null;
  timerStarted = false;
  remainingSeconds = 0;
  timerDurationSeconds = getModeDuration(activeMode);
  setRunning(false);
  renderTimer();
  renderTasks();
  renderStatistics();
  updateCycle();
  return true;
}

function updateCycle() {
  const cycleProgress = completedSessions % 4;
  const displayProgress = cycleProgress === 0 && completedSessions > 0 ? 4 : cycleProgress;
  cycleLabel.textContent = `${displayProgress} de 4 sessões`;
  cycleFill.style.width = `${displayProgress * 25}%`;
}

function updateCurrentTask() {
  const target = findTarget(activeTaskId);
  const entry = target && (target.subtask || target.task);
  const available = Boolean(entry) && (!entry.done ||
    (isRecurringTask(target.task) && isCurrentRecurringTask(target.task)));
  if (!available) {
    currentTaskLabel.textContent = "Escolha uma tarefa para começar";
  } else if (target.subtask) {
    currentTaskLabel.textContent =
      `${target.task.name} › ${target.subtask.name} · ${target.subtask.pomos}/${target.subtask.goal} pomodoros`;
  } else {
    currentTaskLabel.textContent = target.task.name;
  }
  taskIndicator.classList.toggle("has-task", available);
}

function renderFocusOverview(isRunning = intervalId !== null) {
  if (!focusScreen.open) return;
  focusCurrentTask.textContent = currentTaskLabel.textContent;
  const todayKey = dateKeyOffset(0);
  const todaySessions = studySessions.filter(session => localDateKey(new Date(session.completedAt)) === todayKey);
  focusTodayMinutes.textContent = Math.round(todaySessions.reduce((total, session) => total + session.durationSeconds, 0) / 60);
  const todayTasks = getTasksForView("today");
  const locked = activeMode === "focus" && (isRunning || Boolean(countUpDraft));
  focusTaskNote.hidden = !locked || todayTasks.length === 0;
  focusTaskNote.textContent = countUpDraft
    ? "Finalize a contagem para trocar de tarefa."
    : "Pause o foco para trocar de tarefa.";
  focusTaskList.replaceChildren();
  todayTasks.forEach(task => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "focus-task-button";
    button.setAttribute("aria-pressed", String(findTarget(activeTaskId)?.task.id === task.id));
    button.disabled = locked || (task.done && !(isRecurringTask(task) && isCurrentRecurringTask(task)));
    const mark = document.createElement("span");
    mark.className = "focus-task-mark";
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = "▶";
    const content = document.createElement("span");
    const name = document.createElement("span");
    name.className = "focus-task-name";
    name.textContent = task.name;
    const meta = document.createElement("span");
    meta.className = "focus-task-meta";
    meta.textContent = `${task.plannedPomos} ${task.plannedPomos === 1 ? "pomodoro" : "pomodoros"}`;
    content.append(name, meta);
    button.append(mark, content);
    button.addEventListener("click", () => {
      activeTaskId = task.id;
      syncFocusDuration();
      renderTasks();
    });
    item.append(button);
    focusTaskList.append(item);
  });
  focusTasksEmpty.hidden = todayTasks.length > 0;
  focusHistoryList.replaceChildren();
  todaySessions.slice().sort((a, b) => b.completedAt - a.completedAt).forEach(session => {
    const item = document.createElement("li");
    const name = document.createElement("span");
    const time = document.createElement("span");
    name.textContent = session.taskName || "Foco livre";
    time.textContent = `${new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(new Date(session.completedAt))} · ${Math.round(session.durationSeconds / 60)} min`;
    item.append(name, time);
    focusHistoryList.append(item);
  });
  focusHistoryEmpty.hidden = todaySessions.length > 0;
}

function openFocusScreen() {
  if (focusScreen.open) return;
  refreshDayIfNeeded();
  focusScreen.showModal();
  miniTimer.hidden = true;
  renderFocusOverview();
  closeFocusScreenButton.focus();
}

function createIconButton(className, label, content) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.setAttribute("aria-label", label);
  if (typeof content === "string") button.textContent = content;
  else button.append(content);
  return button;
}

function createCheckIcon() {
  const check = document.createElement("span");
  check.className = "task-check";
  check.setAttribute("aria-hidden", "true");
  check.innerHTML = '<svg viewBox="0 0 12 12"><path d="m2 6 2.5 2.5L10 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return check;
}

function createPlannedPomoIcons(count) {
  const icons = document.createElement("span");
  icons.className = "task-planned-pomos";
  icons.setAttribute("role", "img");
  icons.setAttribute("aria-label", `${count} Pomodoros planejados`);
  icons.title = `${count} Pomodoros planejados`;
  for (let index = 0; index < Math.min(count, 5); index += 1) {
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "◷";
    icons.append(icon);
  }
  if (count > 5) {
    const extra = document.createElement("span");
    extra.className = "task-planned-extra";
    extra.textContent = `+${count - 5}`;
    icons.append(extra);
  }
  return icons;
}

function createSelectButton(entry, labelPrefix, plannedPomos = null, onSelect = null) {
  const target = findTarget(entry.id);
  const recurring = target && isRecurringTask(target.task);
  const repeatToday = recurring && isCurrentRecurringTask(target.task);
  const unavailable = target && isUnavailableContainerTask(target.task);
  const canSelect = !unavailable && (!entry.done || repeatToday);
  const isActive = entry.id === activeTaskId && canSelect;
  const selectButton = document.createElement("button");
  selectButton.type = "button";
  selectButton.className = "task-select";
  selectButton.setAttribute("aria-label", unavailable && onSelect
    ? `Abrir detalhes: ${entry.name}, não agendada para hoje`
    : `${labelPrefix}: ${entry.name}`);
  selectButton.setAttribute("aria-pressed", String(isActive));
  selectButton.disabled = !canSelect && !onSelect;
  selectButton.addEventListener("click", event => {
    if (countUpDraft) {
      if (onSelect) onSelect();
      else window.alert("Finalize a contagem para trocar de tarefa.");
      return;
    }
    if (canSelect) {
      activeTaskId = onSelect && !event.target.closest(".task-select-mark")
        ? entry.id
        : activeTaskId === entry.id ? null : entry.id;
    }
    renderTasks();
    if (canSelect) syncFocusDuration();
    if (onSelect) onSelect();
  });

  const selectMark = document.createElement("span");
  selectMark.className = "task-select-mark";
  selectMark.setAttribute("aria-hidden", "true");
  const name = document.createElement("span");
  name.className = "task-name";
  name.textContent = entry.name;
  if (Number.isFinite(plannedPomos)) {
    const content = document.createElement("span");
    content.className = "task-select-content";
    content.append(name, createPlannedPomoIcons(plannedPomos));
    if (activeView === "project" && isValidDateKey(entry.scheduledDate)) {
      const scheduledDate = document.createElement("span");
      scheduledDate.className = "task-scheduled-date";
      const date = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" })
        .format(dateFromKey(entry.scheduledDate));
      scheduledDate.textContent = entry.repeatDaily ? `${date} · Início` : date;
      scheduledDate.setAttribute("aria-label", `Agendada para ${date}${entry.repeatDaily ? ", início da repetição" : ""}`);
      content.append(scheduledDate);
    }
    if (unavailable) {
      const status = document.createElement("span");
      status.className = "task-unavailable";
      status.textContent = "Não agendada para hoje · Clique para editar";
      content.append(status);
    }
    selectButton.append(selectMark, content);
  } else {
    selectButton.append(selectMark, name);
  }
  return selectButton;
}

function createPomodoroBadge(pomos, goal) {
  const badge = document.createElement("span");
  badge.className = "task-pomos";
  badge.classList.toggle("is-reached", pomos >= goal);
  badge.textContent = `${pomos}/${goal}`;
  badge.title = "Pomodoros concluídos / meta";
  badge.setAttribute("aria-label", `${pomos} de ${goal} pomodoros`);
  return badge;
}

function formatStudyTime(seconds) {
  const minutes = Math.round(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest}min`;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}min`;
}

function createStudyStats(pomos, seconds, partial = 0, excess = 0) {
  const stats = document.createElement("span");
  stats.className = "task-stats";
  const details = [
    partial > 0 ? `parcial ${formatTime(partial)}` : "",
    excess > 0 ? `excedente ${formatTime(excess)}` : ""
  ].filter(Boolean);
  stats.textContent = `${pomos} 🍅 · ${formatStudyTime(seconds)}${details.length ? ` · ${details.join(" · ")}` : ""}`;
  stats.title = "Pomodoros feitos e tempo estudado";
  stats.setAttribute("aria-label", `${pomos} pomodoros feitos, ${formatStudyTime(seconds)} estudados${details.length ? `, ${details.join(", ")}` : ""}`);
  return stats;
}

function createSubtaskForm(task) {
  const form = document.createElement("form");
  form.className = "subtask-form";

  const nameLabel = document.createElement("label");
  nameLabel.className = "sr-only";
  nameLabel.textContent = `Nome da subtarefa de ${task.name}`;
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.maxLength = 100;
  nameInput.placeholder = "Nome da subtarefa";
  nameInput.autocomplete = "off";
  nameInput.id = `subtask-name-${task.id}`;
  nameLabel.htmlFor = nameInput.id;

  const goalWrapper = document.createElement("label");
  goalWrapper.className = "subtask-goal";
  const goalText = document.createElement("span");
  goalText.textContent = "Meta";
  const goalInput = document.createElement("input");
  goalInput.type = "number";
  goalInput.min = 1;
  goalInput.max = MAX_POMODORO_GOAL;
  goalInput.value = 2;
  goalInput.setAttribute("aria-label", "Meta de pomodoros da subtarefa");
  const goalUnit = document.createElement("span");
  goalUnit.textContent = "🍅";
  goalUnit.setAttribute("aria-hidden", "true");
  goalWrapper.append(goalText, goalInput, goalUnit);

  const submit = document.createElement("button");
  submit.type = "submit";
  submit.textContent = "Adicionar";

  form.append(nameLabel, nameInput, goalWrapper, submit);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
      nameInput.focus();
      return;
    }
    const goal = Math.min(MAX_POMODORO_GOAL, Math.max(1, Math.floor(Number(goalInput.value)) || 1));
    const subtask = { id: crypto.randomUUID(), name, done: false, goal, pomos: 0, seconds: 0 };
    task.subtasks.push(subtask);
    if (!countUpDraft) activeTaskId = subtask.id;
    saveTasks();
    renderTasks();
    const nextInput = document.querySelector(`#subtask-name-${CSS.escape(task.id)}`);
    if (nextInput) nextInput.focus();
  });
  return form;
}

function createSubtaskItem(task, subtask) {
  const item = document.createElement("li");
  item.className = "task-item subtask-item";
  item.classList.toggle("is-done", subtask.done);
  item.classList.toggle("is-selected", subtask.id === activeTaskId && !subtask.done);

  const completeButton = createIconButton(
    "task-complete",
    `${subtask.done ? "Marcar como pendente" : "Concluir"} subtarefa: ${subtask.name}`,
    createCheckIcon()
  );
  completeButton.addEventListener("click", () => {
    if (!canChangeCountUpTarget(task.id, subtask.id)) return;
    const wasActive = activeTaskId === subtask.id;
    subtask.done = !subtask.done;
    if (subtask.done && wasActive) activeTaskId = null;
    saveTasks();
    renderTasks();
    if (subtask.done && wasActive) syncFocusDuration();
  });

  const removeButton = createIconButton("task-remove", `Remover subtarefa: ${subtask.name}`, "×");
  removeButton.addEventListener("click", () => {
    if (!canChangeCountUpTarget(task.id, subtask.id)) return;
    const wasActive = activeTaskId === subtask.id;
    task.subtasks = task.subtasks.filter(current => current.id !== subtask.id);
    if (wasActive) activeTaskId = null;
    saveTasks();
    renderTasks();
    if (wasActive) syncFocusDuration();
  });

  item.append(
    createSelectButton(subtask, "Selecionar subtarefa"),
    createStudyStats(subtask.pomos, subtask.seconds, subtask.partialFocusSeconds || 0, subtask.excessFocusSeconds || 0),
    createPomodoroBadge(subtask.pomos, subtask.goal),
    completeButton,
    removeButton
  );
  return item;
}

function updatePlannedPomos(value) {
  const count = Math.min(MAX_POMODORO_GOAL, Math.max(1, Math.floor(value) || 1));
  taskPomosInput.value = String(count);
  pomoChoiceButtons.forEach(button => {
    const option = Number(button.dataset.pomos);
    button.classList.toggle("is-active", option <= count);
    button.setAttribute("aria-pressed", String(option === count));
  });
  if (count > 5) pomoMoreButton.textContent = String(count);
  else pomoMoreButton.textContent = "›";
  pomoMoreButton.setAttribute("aria-label", `Mais quantidades de Pomodoros; ${count} selecionado${count === 1 ? "" : "s"}`);
  pomoMoreMenu.querySelectorAll("[data-pomos]").forEach(button => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.pomos) === count));
  });
}

function renderPomoMoreMenu() {
  pomoMoreMenu.replaceChildren();
  for (let count = 6; count <= MAX_POMODORO_GOAL; count += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "pomo-more-option";
    option.dataset.pomos = count;
    option.textContent = String(count);
    option.setAttribute("aria-label", `Planejar ${count} Pomodoros`);
    option.addEventListener("click", () => {
      updatePlannedPomos(count);
      pomoMoreMenu.hidden = true;
      pomoMoreButton.setAttribute("aria-expanded", "false");
    });
    pomoMoreMenu.append(option);
  }
}

function renderProjectPicker() {
  projectPickerMenu.replaceChildren();
  const selectedProjectId = newTaskProjectOverride === undefined
    ? getDefaultNewTaskProject()
    : newTaskProjectOverride;
  const options = [{ id: null, name: "Tarefas", color: "#19a7ef" }, ...projects.filter(project => !project.completed)];
  options.forEach(project => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "project-picker-option";
    option.setAttribute("role", "menuitemradio");
    option.setAttribute("aria-checked", String(project.id === selectedProjectId));
    option.setAttribute("aria-label", project.name);
    const dot = document.createElement("span");
    dot.className = "project-color-dot";
    dot.style.backgroundColor = project.color;
    const name = document.createElement("span");
    name.textContent = project.name;
    const check = document.createElement("span");
    check.className = "project-option-check";
    check.textContent = project.id === selectedProjectId ? "✓" : "";
    option.append(dot, name, check);
    option.addEventListener("click", () => {
      newTaskProjectOverride = project.id;
      updateTaskInputPlaceholder();
      renderProjectPicker();
      projectPickerMenu.hidden = true;
      projectPickerButton.setAttribute("aria-expanded", "false");
    });
    projectPickerMenu.append(option);
  });
}

function findTask(id) {
  return tasks.find(task => task.id === id) || null;
}

function formatDeadline(dateKey) {
  if (!isValidDateKey(dateKey)) return "Algum dia";
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", year: "numeric" })
    .format(dateFromKey(dateKey));
}

function toDateTimeLocal(dateValue) {
  if (!dateValue) return "";
  const date = new Date(dateValue);
  if (!Number.isFinite(date.getTime())) return "";
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

function closeDetailPopovers() {
  [
    [pomoConfigPopover, detailPomodoroButton],
    [schedulePopover, detailScheduleButton],
    [deadlinePopover, detailDeadlineButton],
    [detailProjectMenu, detailProjectButton],
    [reminderPopover, detailReminderButton],
    [repeatPopover, repeatButton]
  ].forEach(([popover, button]) => {
    popover.hidden = true;
    button.setAttribute("aria-expanded", "false");
  });
}

function toggleDetailPopover(popover, button) {
  const isOpening = popover.hidden;
  closeDetailPopovers();
  popover.hidden = !isOpening;
  button.setAttribute("aria-expanded", String(isOpening));
}

function updatePomodoroEstimate() {
  const planned = Math.min(MAX_POMODORO_GOAL, Math.max(1, Number(detailPlannedPomos.value) || 1));
  const minutes = Math.min(90, Math.max(1, Number(detailFocusMinutes.value) || 1));
  pomoEstimatePreview.textContent = `${formatStudyTime(planned * minutes * 60)} no total`;
}

function renderDetailProjectMenu(task) {
  detailProjectMenu.replaceChildren();
  [{ id: null, name: "Tarefas", color: "#19a7ef" }, ...projects.filter(project => !project.completed)].forEach(project => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "detail-project-option";
    option.setAttribute("role", "menuitemradio");
    option.setAttribute("aria-checked", String(project.id === task.projectId));
    const dot = document.createElement("span");
    dot.className = "project-color-dot";
    dot.style.backgroundColor = project.color;
    const name = document.createElement("span");
    name.textContent = project.name;
    const check = document.createElement("span");
    check.className = "project-option-check";
    check.textContent = project.id === task.projectId ? "✓" : "";
    option.append(dot, name, check);
    option.addEventListener("click", () => {
      updateRepeatField(task, "projectId", project.id);
      saveTasks();
      renderTasks();
      renderTaskDetails();
      closeDetailPopovers();
    });
    detailProjectMenu.append(option);
  });
}

function updateRepeatAllCheckbox() {
  const selectedCount = repeatDayInputs.filter(input => input.checked).length;
  repeatDailyInput.checked = selectedCount === repeatDayInputs.length;
  repeatDailyInput.indeterminate = selectedCount > 0 && selectedCount < repeatDayInputs.length;
}

function renderRepeatControls(task) {
  const template = getRepeatTemplate(task);
  const days = template ? template.repeatDays : [];
  repeatDayInputs.forEach(input => {
    input.checked = days.includes(Number(input.dataset.repeatDay));
  });
  updateRepeatAllCheckbox();
}

function renderTaskDetails() {
  const task = findTask(detailsTaskId);
  if (!task) {
    closeTaskDetails();
    return;
  }
  detailsTaskName.textContent = task.name;
  detailPlannedPomos.value = String(task.plannedPomos);
  detailFocusMinutes.value = String(task.focusDurationMinutes);
  const pomodoroLabel = task.plannedPomos === 1 ? "Pomodoro" : "Pomodoros";
  detailPomodoroValue.textContent =
    `${task.plannedPomos} ${pomodoroLabel} · ${formatStudyTime(task.plannedPomos * task.focusDurationMinutes * 60)}`;
  const template = getRepeatTemplate(task);
  const unavailable = isUnavailableContainerTask(task);
  detailAddStageButton.disabled = unavailable;
  detailAddStageButton.title = unavailable ? "Disponível nos dias agendados." : "";
  if (unavailable) {
    detailStageForm.hidden = true;
    detailAddStageButton.setAttribute("aria-expanded", "false");
  }
  const scheduleTask = template || task;
  detailScheduleValue.textContent = formatDeadline(scheduleTask.scheduledDate);
  detailScheduleInput.value = scheduleTask.scheduledDate || "";
  detailScheduleInput.disabled = false;
  saveScheduleButton.disabled = false;
  scheduleHelp.textContent = "Altera o dia de início, sem mudar a data limite.";
  scheduleError.textContent = "";
  detailDeadlineValue.textContent = formatDeadline(task.deadlineDate);
  detailDeadlineInput.value = task.deadlineDate || "";
  deadlineError.textContent = "";
  detailProjectValue.textContent = projects.find(project => project.id === task.projectId)?.name || "Tarefas";
  detailReminderEnabled.checked = Boolean(task.reminderAt);
  detailReminderAt.value = toDateTimeLocal(task.reminderAt);
  detailReminderValue.textContent = task.reminderAt
    ? new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })
      .format(new Date(task.reminderAt))
    : "Nenhum";
  renderRepeatControls(task);
  const repeatDays = template ? template.repeatDays : [];
  repeatValue.textContent = repeatDays.length === 7
    ? "Todos os dias"
    : repeatDays.length ? repeatDays.map(day => WEEKDAY_NAMES[day]).join(", ") : "Nenhum";
  repeatValue.title = repeatValue.textContent;
  detailNotes.value = task.notes;
  detailStageList.replaceChildren();
  task.subtasks.forEach(subtask => {
    const item = document.createElement("li");
    item.className = "detail-stage-item";
    item.classList.toggle("is-done", subtask.done);
    const toggleButton = createIconButton(
      "detail-stage-toggle",
      `${subtask.done ? "Reabrir" : "Concluir"} etapa: ${subtask.name}`,
      subtask.done ? "✓" : "○"
    );
    toggleButton.disabled = unavailable;
    if (unavailable) toggleButton.title = "Disponível nos dias agendados.";
    toggleButton.addEventListener("click", () => {
      if (!canChangeCountUpTarget(task.id, subtask.id)) return;
      const wasActive = activeTaskId === subtask.id;
      subtask.done = !subtask.done;
      if (subtask.done && wasActive) activeTaskId = null;
      saveTasks();
      renderTasks();
      renderTaskDetails();
      if (subtask.done && wasActive) syncFocusDuration();
    });
    const name = document.createElement("span");
    name.className = "detail-stage-name";
    name.textContent = subtask.name;
    const goal = document.createElement("span");
    goal.className = "detail-stage-goal";
    goal.textContent = `${subtask.pomos}/${subtask.goal}`;
    const removeButton = createIconButton("detail-stage-remove", `Remover etapa: ${subtask.name}`, "×");
    removeButton.disabled = unavailable;
    if (unavailable) removeButton.title = "Disponível nos dias agendados.";
    removeButton.addEventListener("click", () => {
      if (!canChangeCountUpTarget(task.id, subtask.id)) return;
      const wasActive = activeTaskId === subtask.id;
      task.subtasks = task.subtasks.filter(current => current.id !== subtask.id);
      if (wasActive) activeTaskId = null;
      saveTasks();
      renderTasks();
      renderTaskDetails();
      if (wasActive) syncFocusDuration();
    });
    item.append(toggleButton, name, goal, removeButton);
    detailStageList.append(item);
  });
  reminderError.textContent = "";
  updatePomodoroEstimate();
  renderDetailProjectMenu(task);
}

function openTaskDetails(taskId) {
  detailsTaskId = taskId;
  resetTaskRename();
  detailStageForm.hidden = true;
  detailAddStageButton.setAttribute("aria-expanded", "false");
  closeDetailPopovers();
  renderTaskDetails();
  taskDetailsPanel.hidden = false;
  taskDetailsPanel.setAttribute("aria-hidden", "false");
}

function syncDisplayedRepeatDetails() {
  if (activeView !== "project" && activeView !== "tasks") return;
  const task = findTask(detailsTaskId);
  const template = task && getRepeatTemplate(task);
  if (!template) return;
  const projectId = activeView === "project" ? activeProjectId : null;
  const displayed = getContainerTasks(projectId).find(current => current.repeatSeriesId === template.id);
  if (displayed) detailsTaskId = displayed.id;
}

function closeTaskDetails() {
  closeDetailPopovers();
  resetTaskRename();
  detailsTaskId = null;
  taskDetailsPanel.hidden = true;
  taskDetailsPanel.setAttribute("aria-hidden", "true");
}

function resetTaskRename() {
  detailRenameForm.hidden = true;
  detailTaskNameHeading.hidden = false;
  detailRenameError.textContent = "";
}

function removeUnworkedOccurrencesBeyondDeadline(template, deadlineDate) {
  tasks = tasks.filter(task => {
    if (task.id === template.id || task.repeatSeriesId !== template.id ||
        !isValidDateKey(task.scheduledDate) || task.scheduledDate <= deadlineDate) return true;
    const hasChanges = task.done || task.pomos > 0 || task.seconds > 0 || task.notes ||
      task.reminderSent || task.reminderAt !== getOccurrenceReminder(template, task.scheduledDate) ||
      task.name !== template.name || task.projectId !== template.projectId ||
      task.plannedPomos !== template.plannedPomos || task.focusDurationMinutes !== template.focusDurationMinutes ||
      task.subtasks.length !== template.subtasks.length ||
      task.subtasks.some((subtask, index) => {
        const source = template.subtasks[index];
        return subtask.done || subtask.pomos > 0 || subtask.seconds > 0 ||
          subtask.name !== source.name || subtask.goal !== source.goal;
      });
    if (hasChanges) return true;
    clearActiveIfInside(task);
    if (subtaskFormTaskId === task.id) subtaskFormTaskId = null;
    return false;
  });
}

async function saveTaskReminder() {
  const task = findTask(detailsTaskId);
  if (!task) return;
  if (!detailReminderEnabled.checked) {
    task.reminderAt = null;
    task.reminderSent = false;
    reminderError.textContent = "";
  } else {
    if (!("Notification" in window)) {
      reminderError.textContent = "Este navegador não oferece suporte a notificações.";
      return;
    }
    if (!detailReminderAt.value) {
      reminderError.textContent = "Escolha a data e a hora do lembrete.";
      return;
    }
    const reminderDate = new Date(detailReminderAt.value);
    if (!Number.isFinite(reminderDate.getTime()) || reminderDate.getTime() <= Date.now()) {
      reminderError.textContent = "Escolha uma data e hora futuras.";
      return;
    }
    let permission = Notification.permission;
    if (permission === "default") {
      try {
        permission = await Notification.requestPermission();
      } catch (error) {
        console.error("Não foi possível solicitar permissão para notificações.", error);
        reminderError.textContent = "Não foi possível solicitar permissão para notificações.";
        return;
      }
    }
    if (permission !== "granted") {
      reminderError.textContent = permission === "denied"
        ? "As notificações estão bloqueadas nas permissões do navegador."
        : "Permita as notificações para ativar o lembrete.";
      return;
    }
    task.reminderAt = reminderDate.toISOString();
    task.reminderSent = false;
    reminderError.textContent = "";
  }
  const template = getRepeatTemplate(task);
  if (template) {
    template.reminderAt = task.reminderAt;
    template.reminderSent = false;
    const reminder = template.reminderAt ? new Date(template.reminderAt) : null;
    tasks.filter(occurrence =>
      occurrence.id !== template.id && occurrence.repeatSeriesId === template.id &&
      isValidDateKey(occurrence.scheduledDate) &&
      occurrence.scheduledDate >= dateKeyOffset(0)
    ).forEach(occurrence => {
      if (!reminder) {
        occurrence.reminderAt = null;
      } else {
        const scheduledReminder = dateFromKey(occurrence.scheduledDate);
        scheduledReminder.setHours(reminder.getHours(), reminder.getMinutes(), 0, 0);
        occurrence.reminderAt = scheduledReminder.toISOString();
      }
      occurrence.reminderSent = false;
    });
  }
  saveTasks();
  renderTaskDetails();
  renderTasks();
  closeDetailPopovers();
}

function refreshDayIfNeeded() {
  const todayKey = dateKeyOffset(0);
  if (todayKey === lastRenderedDate) return;
  lastRenderedDate = todayKey;
  const target = findTarget(activeTaskId);
  if (target && isRecurringTask(target.task) && target.task.scheduledDate !== todayKey) {
    if (countUpDraft && !finishCountUp()) return;
    const interrupted = intervalId !== null && activeMode === "focus";
    if (interrupted) stopTimer();
    activeTaskId = null;
    syncFocusDuration();
    if (interrupted) timerHint.textContent = "O dia mudou. Selecione a tarefa de hoje para continuar.";
  }
  const detailedTask = findTask(detailsTaskId);
  if (detailedTask && isRecurringTask(detailedTask)) closeTaskDetails();
  renderTasks();
  renderStatistics();
}

function checkTaskReminders() {
  refreshDayIfNeeded();
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const now = Date.now();
  let changed = false;
  tasks.forEach(task => {
    if (isProjectCompleted(task.projectId)) return;
    if (isRecurringTask(task) && !isCurrentRecurringTask(task)) return;
    if (!task.reminderAt || task.reminderSent || new Date(task.reminderAt).getTime() > now) return;
    try {
      new Notification("Hora de começar o Pomodoro", {
        body: task.name,
        tag: `foco-${task.id}`
      });
      task.reminderSent = true;
      changed = true;
    } catch (error) {
      console.error(`Não foi possível exibir o lembrete da tarefa "${task.name}".`, error);
      if (detailsTaskId === task.id) {
        reminderError.textContent = "Não foi possível exibir a notificação. Confira as permissões do navegador.";
      }
      task.reminderSent = true;
      changed = true;
    }
  });
  if (changed) saveTasks();
}

function renderProjects() {
  projectList.replaceChildren();
  projects.filter(project => !project.completed).forEach(project => {
    const projectTasks = getContainerTasks(project.id);
    const minutes = Math.round(getProjectStudySeconds(project.id) / 60);
    const row = document.createElement("div");
    row.className = "project-nav-row";
    const item = document.createElement("button");
    item.type = "button";
    item.className = "sidebar-item project-nav-item";
    const isActive = activeView === "project" && activeProjectId === project.id;
    item.classList.toggle("is-active", isActive);
    if (isActive) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
    item.setAttribute("aria-label", `${project.name}, ${minutes} minutos estudados, ${projectTasks.length} tarefas`);
    const dot = document.createElement("span");
    dot.className = "project-color-dot";
    dot.style.backgroundColor = project.color;
    const name = document.createElement("span");
    name.className = "project-nav-name";
    name.textContent = project.name;
    const meta = document.createElement("span");
    meta.className = "sidebar-meta";
    meta.textContent = `${minutes}m  ${projectTasks.length}`;
    item.append(dot, name, meta);
    item.addEventListener("click", () => {
      activeProjectId = project.id;
      activeView = "project";
      homeView.hidden = false;
      statisticsView.hidden = true;
      subtaskFormTaskId = null;
      newTaskProjectOverride = undefined;
      taskDateInput.value = dateKeyOffset(0);
      navButtons.forEach(button => {
        button.classList.remove("is-active");
        button.removeAttribute("aria-current");
      });
      renderTasks();
    });
    const optionsButton = document.createElement("button");
    optionsButton.type = "button";
    optionsButton.className = "project-options-button";
    optionsButton.textContent = "⋯";
    optionsButton.setAttribute("aria-label", `Opções do projeto ${project.name}`);
    optionsButton.setAttribute("aria-expanded", "false");
    const menu = document.createElement("div");
    menu.className = "project-options-menu";
    menu.id = `project-options-${project.id}`;
    menu.hidden = true;
    optionsButton.setAttribute("aria-controls", menu.id);
    const renameButton = document.createElement("button");
    renameButton.type = "button";
    renameButton.textContent = "Editar projeto";
    renameButton.addEventListener("click", () => {
      closeProjectMenus();
      openProjectRename(project);
    });
    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.textContent = "Concluir";
    completeButton.addEventListener("click", () => {
      closeProjectMenus();
      setProjectCompleted(project.id, true);
    });
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "project-options-delete";
    deleteButton.textContent = "Excluir";
    deleteButton.addEventListener("click", () => {
      closeProjectMenus();
      openDeleteProjectDialog(project);
    });
    menu.append(renameButton, completeButton, deleteButton);
    optionsButton.addEventListener("click", () => {
      const isOpening = menu.hidden;
      closeProjectMenus();
      if (isOpening) {
        const bounds = optionsButton.getBoundingClientRect();
        menu.style.left = `${Math.max(8, Math.min(bounds.right - 8, window.innerWidth - 243))}px`;
        menu.style.top = `${Math.max(8, Math.min(bounds.bottom, window.innerHeight - 130))}px`;
      }
      menu.hidden = !isOpening;
      optionsButton.setAttribute("aria-expanded", String(isOpening));
      if (isOpening) renameButton.focus();
    });
    row.append(item, optionsButton, menu);
    projectList.append(row);
  });
  renderProjectPicker();
}

function closeProjectMenus() {
  projectList.querySelectorAll(".project-options-menu").forEach(menu => { menu.hidden = true; });
  projectList.querySelectorAll(".project-options-button").forEach(button => {
    button.setAttribute("aria-expanded", "false");
  });
}

function setProjectCompleted(projectId, completed) {
  if (!projects.some(project => project.id === projectId)) {
    console.error("Não foi possível encontrar o projeto para alterar seu estado.");
    window.alert("Não foi possível encontrar o projeto.");
    return;
  }
  if (completed && countUpDraft && countUpDraft.projectId === projectId && !finishCountUp()) return;
  const nextProjects = projects.map(project => project.id === projectId ? { ...project, completed } : project);
  if (!saveProjects(nextProjects)) {
    window.alert("Não foi possível salvar o projeto. Verifique o armazenamento do navegador e tente novamente.");
    return;
  }
  projects = nextProjects;
  if (completed) {
    const target = findTarget(activeTaskId);
    if (target && target.task.projectId === projectId) {
      const interrupted = intervalId !== null && activeMode === "focus";
      if (interrupted) stopTimer();
      activeTaskId = null;
      syncFocusDuration();
      if (interrupted) timerHint.textContent = "O projeto foi concluído. Reabra-o para continuar esta tarefa.";
    }
    const detailedTask = findTask(detailsTaskId);
    if (detailedTask && detailedTask.projectId === projectId) closeTaskDetails();
    if (findTask(subtaskFormTaskId)?.projectId === projectId) subtaskFormTaskId = null;
    if (newTaskProjectOverride === projectId) newTaskProjectOverride = undefined;
    if (activeView === "project" && activeProjectId === projectId) {
      navButtons.find(button => button.dataset.view === "today").click();
      return;
    }
  }
  renderTasks();
}

function renderCompletedProjects() {
  completedProjectList.replaceChildren();
  const query = taskSearchQuery.trim().toLocaleLowerCase("pt-BR");
  const completedProjects = activeView === "completed"
    ? projects.filter(project => project.completed && project.name.toLocaleLowerCase("pt-BR").includes(query))
    : [];
  completedProjects.forEach(project => {
    const item = document.createElement("li");
    item.className = "completed-project-item";
    const dot = document.createElement("span");
    dot.className = "project-color-dot";
    dot.style.backgroundColor = project.color;
    const name = document.createElement("span");
    name.className = "completed-project-name";
    name.textContent = project.name;
    const reopen = document.createElement("button");
    reopen.type = "button";
    reopen.className = "completed-project-reopen";
    reopen.textContent = "Reabrir";
    reopen.setAttribute("aria-label", `Reabrir projeto ${project.name}`);
    reopen.addEventListener("click", () => setProjectCompleted(project.id, false));
    item.append(dot, name, reopen);
    completedProjectList.append(item);
  });
  completedProjectsSection.hidden = completedProjects.length === 0;
  return completedProjects.length;
}

function renderTasks() {
  const activeTarget = findTarget(activeTaskId);
  if (activeTarget && isRecurringTask(activeTarget.task) && !isCurrentRecurringTask(activeTarget.task)) {
    const interrupted = intervalId !== null && activeMode === "focus";
    if (interrupted) stopTimer();
    activeTaskId = null;
    syncFocusDuration();
    if (interrupted) timerHint.textContent = "Esta tarefa não está disponível hoje.";
  }
  taskList.replaceChildren();
  const visibleTasks = getVisibleTasks();
  visibleTasks.forEach(task => {
    const unavailable = isUnavailableContainerTask(task);
    const group = document.createElement("li");
    group.className = "task-group";

    const item = document.createElement("div");
    item.className = "task-item";
    item.classList.toggle("is-done", task.done && !unavailable);
    item.classList.toggle("is-selected", task.id === activeTaskId);

    const addSubtaskButton = createIconButton("task-add-subtask", `Adicionar subtarefa em: ${task.name}`, "+");
    addSubtaskButton.title = "Adicionar subtarefa";
    addSubtaskButton.disabled = unavailable;
    if (unavailable) addSubtaskButton.title = "Disponível nos dias agendados.";
    addSubtaskButton.setAttribute("aria-expanded", String(subtaskFormTaskId === task.id));
    addSubtaskButton.addEventListener("click", () => {
      subtaskFormTaskId = subtaskFormTaskId === task.id ? null : task.id;
      renderTasks();
      if (subtaskFormTaskId === task.id) {
        document.querySelector(`#subtask-name-${CSS.escape(task.id)}`)?.focus();
      }
    });

    const completeButton = createIconButton(
      "task-complete",
      `${task.done ? "Marcar como pendente" : "Concluir"}: ${task.name}`,
      createCheckIcon()
    );
    completeButton.disabled = unavailable;
    if (unavailable) completeButton.title = "Disponível nos dias agendados.";
    completeButton.addEventListener("click", () => {
      if (!canChangeCountUpTarget(task.id)) return;
      task.done = !task.done;
      task.completedAt = task.done ? Date.now() : null;
      if (task.done && !isRecurringTask(task)) clearActiveIfInside(task);
      saveTasks();
      renderTasks();
    });

    const removeButton = createIconButton("task-remove", `Remover tarefa: ${task.name}`, "×");
    removeButton.addEventListener("click", () => {
      if (!canChangeCountUpTarget(task.id)) return;
      const template = getRepeatTemplate(task);
      const seriesId = template ? template.id : task.id;
      if (countUpDraft && tasks.some(current =>
        current.id === countUpDraft.taskId && (current.id === seriesId || current.repeatSeriesId === seriesId)
      )) {
        window.alert("Finalize a contagem antes de remover esta tarefa.");
        return;
      }
      clearActiveIfInside(task);
      if (subtaskFormTaskId === task.id) subtaskFormTaskId = null;
      tasks = tasks.filter(current => current.id !== seriesId && current.repeatSeriesId !== seriesId);
      saveTasks();
      renderTasks();
    });

    item.append(createSelectButton(
      task,
      "Selecionar tarefa",
      task.plannedPomos,
      () => openTaskDetails(task.id)
    ));
    const totalPomos = task.subtasks.reduce((sum, subtask) => sum + subtask.pomos, task.pomos);
    const totalSeconds = task.subtasks.reduce((sum, subtask) => sum + subtask.seconds, task.seconds);
    const partial = task.subtasks.reduce((sum, subtask) => sum + (subtask.partialFocusSeconds || 0), task.partialFocusSeconds || 0);
    const excess = task.subtasks.reduce((sum, subtask) => sum + (subtask.excessFocusSeconds || 0), task.excessFocusSeconds || 0);
    if (!unavailable) item.append(createStudyStats(totalPomos, totalSeconds, partial, excess));
    if (!unavailable && task.subtasks.length > 0) {
      const totalGoal = task.subtasks.reduce((sum, subtask) => sum + subtask.goal, 0);
      item.append(createPomodoroBadge(totalPomos, totalGoal));
    }
    item.append(addSubtaskButton, completeButton, removeButton);
    group.append(item);

    if (!unavailable && task.subtasks.length > 0) {
      const subtaskList = document.createElement("ul");
      subtaskList.className = "subtask-list";
      task.subtasks.forEach(subtask => subtaskList.append(createSubtaskItem(task, subtask)));
      group.append(subtaskList);
    }
    if (!unavailable && subtaskFormTaskId === task.id) group.append(createSubtaskForm(task));

    taskList.append(group);
  });
  const completedProjectCount = renderCompletedProjects();
  taskTotal.textContent = visibleTasks.length;
  emptyState.hidden = visibleTasks.length > 0 || completedProjectCount > 0;
  taskList.hidden = visibleTasks.length === 0;
  if (detailsTaskId && !findTask(detailsTaskId)) closeTaskDetails();
  if (visibleTasks.length === 0) {
    const emptyTitle = emptyState.querySelector("p");
    const emptyMessage = emptyState.querySelector("span:last-child");
    if (taskSearchQuery.trim()) {
      emptyTitle.textContent = "Nenhuma tarefa encontrada";
      emptyMessage.textContent = "Tente buscar por outro nome.";
    } else {
      emptyTitle.textContent = activeView === "today" ? "Sem tarefas agendadas" : "Nada por aqui ainda";
      emptyMessage.textContent = "Adicione uma tarefa e defina quantos Pomodoros ela precisa.";
    }
  }
  updateCurrentTask();
  updateDashboardSummary();
  updateSidebarMeta();
  renderFocusOverview();
}

modeButtons.forEach(button => {
  button.addEventListener("click", () => selectMode(button.dataset.mode));
});

summaryScopeButtons.forEach(button => {
  button.addEventListener("click", () => {
    projectSummaryPeriod = button.dataset.summaryScope;
    updateDashboardSummary();
  });
});

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    const showStatistics = button.dataset.view === "statistics";
    homeView.hidden = showStatistics;
    statisticsView.hidden = !showStatistics;
    navButtons.forEach(navButton => {
      const selected = navButton === button;
      navButton.classList.toggle("is-active", selected);
      if (selected) navButton.setAttribute("aria-current", "page");
      else navButton.removeAttribute("aria-current");
    });
    if (showStatistics) {
      activeView = "today";
      activeProjectId = null;
      renderProjects();
      renderStatistics();
    }
    else {
      activeView = button.dataset.view;
      activeProjectId = null;
      newTaskProjectOverride = undefined;
      if (activeView === "today" || activeView === "tomorrow") {
        taskDateInput.value = defaultScheduledDate();
      }
      renderTasks();
    }
  });
});

startButton.addEventListener("click", () => {
  const openingFocus = activeMode === "focus" && intervalId === null;
  toggleTimer();
  if (openingFocus && intervalId !== null) openFocusScreen();
});
openFocusScreenButton.addEventListener("click", openFocusScreen);
closeFocusScreenButton.addEventListener("click", () => focusScreen.close());
focusStartButton.addEventListener("click", toggleTimer);
focusFinishButton.addEventListener("click", finishCountUp);
timerDirectionButton.addEventListener("click", () => {
  if (timerStarted) return;
  timerCountdownLabel.textContent = `${formatTime(getModeDuration("focus"))} → 00:00`;
  timerDirectionForm.elements["timer-direction"].value = timerDirection;
  timerDirectionDialog.showModal();
});
timerDirectionCancel.addEventListener("click", () => timerDirectionDialog.close());
timerDirectionForm.addEventListener("submit", event => {
  event.preventDefault();
  if (timerStarted) return;
  timerDirection = timerDirectionForm.elements["timer-direction"].value;
  timerDurationSeconds = getModeDuration(activeMode);
  remainingSeconds = timerDirection === "up" && activeMode === "focus" ? 0 : timerDurationSeconds;
  timerDirectionDialog.close();
  renderTimer();
});
ambientSoundButton.addEventListener("click", () => {
  ambientForm.elements["ambient-sound"].value = ambientSounds.current;
  ambientVolume.value = String(ambientSounds.volume);
  ambientError.hidden = true;
  ambientDialog.showModal();
});
ambientCancel.addEventListener("click", () => ambientDialog.close());
ambientDialog.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  event.preventDefault();
  event.stopPropagation();
  if (!ambientConfirm.disabled) ambientDialog.close();
});
ambientDialog.addEventListener("cancel", event => {
  if (ambientConfirm.disabled) event.preventDefault();
});
ambientForm.addEventListener("submit", async event => {
  event.preventDefault();
  ambientConfirm.disabled = true;
  ambientCancel.disabled = true;
  ambientForm.querySelector("fieldset").disabled = true;
  ambientVolume.disabled = true;
  ambientError.hidden = true;
  const sound = ambientForm.elements["ambient-sound"].value;
  const volume = Number(ambientVolume.value);
  try {
    await ambientSounds.apply(sound, volume);
    ambientSoundButton.title = sound === "none"
      ? "Som ambiente desligado"
      : `Som ambiente: ${ambientForm.querySelector('input:checked').parentElement.querySelector("span:nth-of-type(2)").textContent}`;
    ambientDialog.close();
  } catch (error) {
    console.error("Não foi possível iniciar o som ambiente.", error);
    ambientError.textContent = "Não foi possível iniciar o som. Verifique o áudio do navegador e tente novamente.";
    ambientError.hidden = false;
  } finally {
    ambientConfirm.disabled = false;
    ambientCancel.disabled = false;
    ambientForm.querySelector("fieldset").disabled = false;
    ambientVolume.disabled = false;
  }
});
focusSidebarToggle.addEventListener("click", () => {
  focusSidebar.hidden = !focusSidebar.hidden;
  focusSidebar.parentElement.classList.toggle("is-sidebar-hidden", focusSidebar.hidden);
  focusSidebarToggle.setAttribute("aria-expanded", String(!focusSidebar.hidden));
  const label = focusSidebar.hidden ? "Mostrar resumo do foco" : "Ocultar resumo do foco";
  focusSidebarToggle.setAttribute("aria-label", label);
  focusSidebarToggle.title = label;
  focusSidebarToggle.textContent = focusSidebar.hidden ? "‹" : "›";
});
focusFullscreenButton.disabled = !focusFullscreenContainer.requestFullscreen || !document.exitFullscreen;
focusFullscreenButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement === focusFullscreenContainer) await document.exitFullscreen();
    else await focusFullscreenContainer.requestFullscreen();
  } catch (error) {
    console.error("Não foi possível alterar a tela cheia.", error);
    window.alert("Não foi possível alterar a tela cheia neste navegador.");
  }
});
document.addEventListener("fullscreenchange", () => {
  const isFullscreen = document.fullscreenElement === focusFullscreenContainer;
  focusFullscreenButton.querySelector("span:last-child").textContent =
    isFullscreen ? "Sair da tela cheia" : "Tela cheia";
  if (isFullscreen) flipClose.focus();
  else if (focusScreen.open) focusFullscreenButton.focus();
});
flipClose.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement === focusFullscreenContainer) await document.exitFullscreen();
  } catch (error) {
    console.error("Não foi possível sair da tela cheia.", error);
    window.alert("Não foi possível sair da tela cheia. Use a tecla Esc.");
  }
});
flipToggle.addEventListener("click", toggleTimer);
flipFinish.addEventListener("click", finishCountUp);
[flipMinutes, flipSeconds].forEach(card => {
  card.querySelector(".flip-flap-bottom").addEventListener("animationend", event => {
    if (event.animationName !== "flip-bottom") return;
    card.querySelector(".flip-bottom span").textContent = card.dataset.value;
    card.classList.remove("is-flipping");
  });
});
focusScreen.addEventListener("close", async () => {
  if (!focusScreen.open) miniTimer.hidden = false;
  if (document.fullscreenElement !== focusFullscreenContainer) return;
  try {
    await document.exitFullscreen();
  } catch (error) {
    console.error("Não foi possível sair da tela cheia.", error);
    window.alert("Não foi possível sair da tela cheia. Use a tecla Esc.");
  }
});
miniTimerExpand.addEventListener("click", event => {
  if (event.detail === 0) openFocusScreen();
});
miniTimerExpand.addEventListener("dblclick", openFocusScreen);
miniTimerOpen.addEventListener("click", openFocusScreen);
miniTimerToggle.addEventListener("click", toggleTimer);
miniTimerReset.addEventListener("click", () => resetButton.click());
focusScreen.addEventListener("keydown", event => {
  if (timerDirectionDialog.open || ambientDialog.open) return;
  if (event.key === "Escape") {
    event.preventDefault();
    if (document.fullscreenElement === focusFullscreenContainer) flipClose.click();
    else focusScreen.close();
  }
});
statsScopeButtons.forEach(button => {
  button.addEventListener("click", () => {
    statsScope = button.dataset.statsScope;
    statsScopeButtons.forEach(other =>
      other.setAttribute("aria-pressed", String(other === button))
    );
    renderStatistics();
  });
});
resetButton.addEventListener("click", () => {
  if (countUpDraft) {
    finishCountUp();
    return;
  }
  stopTimer();
  timerStarted = false;
  timerDurationSeconds = getModeDuration(activeMode);
  remainingSeconds = timerDirection === "up" && activeMode === "focus" ? 0 : timerDurationSeconds;
  setRunning(false);
  renderTimer();
});

closeTaskDetailsButton.addEventListener("click", closeTaskDetails);
editTaskNameButton.addEventListener("click", () => {
  const task = findTask(detailsTaskId);
  if (!task) return;
  closeDetailPopovers();
  detailTaskNameInput.value = task.name;
  detailRenameError.textContent = "";
  detailTaskNameHeading.hidden = true;
  detailRenameForm.hidden = false;
  detailTaskNameInput.select();
});
cancelTaskRenameButton.addEventListener("click", () => {
  resetTaskRename();
  editTaskNameButton.focus();
});
detailRenameForm.addEventListener("submit", event => {
  event.preventDefault();
  const task = findTask(detailsTaskId);
  if (!task) return;
  const name = detailTaskNameInput.value.trim();
  if (!name) {
    detailRenameError.textContent = "Digite um nome para a tarefa.";
    detailTaskNameInput.focus();
    return;
  }
  updateRepeatField(task, "name", name);
  saveTasks();
  resetTaskRename();
  renderTasks();
  renderTaskDetails();
  editTaskNameButton.focus();
});
detailPomodoroButton.addEventListener("click", () =>
  toggleDetailPopover(pomoConfigPopover, detailPomodoroButton)
);
detailScheduleButton.addEventListener("click", () => {
  scheduleError.textContent = "";
  toggleDetailPopover(schedulePopover, detailScheduleButton);
});
detailDeadlineButton.addEventListener("click", () => {
  deadlineError.textContent = "";
  toggleDetailPopover(deadlinePopover, detailDeadlineButton);
});
detailProjectButton.addEventListener("click", () =>
  toggleDetailPopover(detailProjectMenu, detailProjectButton)
);
detailReminderButton.addEventListener("click", () => {
  reminderError.textContent = "";
  toggleDetailPopover(reminderPopover, detailReminderButton);
});
repeatButton.addEventListener("click", () => {
  if (repeatPopover.hidden) {
    const task = findTask(detailsTaskId);
    if (task) renderRepeatControls(task);
  }
  toggleDetailPopover(repeatPopover, repeatButton);
});
repeatDailyInput.addEventListener("change", () => {
  repeatDayInputs.forEach(input => { input.checked = repeatDailyInput.checked; });
  updateRepeatAllCheckbox();
});
repeatDayInputs.forEach(input => input.addEventListener("change", updateRepeatAllCheckbox));

detailPlannedPomos.addEventListener("input", updatePomodoroEstimate);
detailFocusMinutes.addEventListener("input", updatePomodoroEstimate);
saveScheduleButton.addEventListener("click", () => {
  const selectedTask = findTask(detailsTaskId);
  if (!selectedTask) return;
  const task = getRepeatTemplate(selectedTask) || selectedTask;
  const date = detailScheduleInput.value;
  if (!isValidDateKey(date)) {
    scheduleError.textContent = "Escolha um dia válido.";
  } else if (task.deadlineDate && date > task.deadlineDate) {
    scheduleError.textContent = "O dia agendado não pode ser posterior à data limite.";
  } else if (task.repeatDaily && tasks.some(current =>
    current.id !== task.id && current.repeatSeriesId === task.id && current.scheduledDate === date
  )) {
    scheduleError.textContent = "Já existe uma ocorrência da tarefa nesse dia.";
  } else {
    task.scheduledDate = date;
    if (task.repeatDaily) task.repeatStartDate = date;
    saveTasks();
    renderTasks();
    syncDisplayedRepeatDetails();
    renderTaskDetails();
    closeDetailPopovers();
    return;
  }
  detailScheduleInput.focus();
});
savePomodoroConfigButton.addEventListener("click", () => {
  const task = findTask(detailsTaskId);
  if (!task) return;
  const plannedPomos = Math.min(
    MAX_POMODORO_GOAL,
    Math.max(1, Math.floor(Number(detailPlannedPomos.value) || 1))
  );
  const focusDurationMinutes = Math.min(90, Math.max(1, Math.floor(Number(detailFocusMinutes.value) || 1)));
  updateRepeatField(task, "plannedPomos", plannedPomos);
  updateRepeatField(task, "focusDurationMinutes", focusDurationMinutes);
  saveTasks();
  renderTaskDetails();
  renderTasks();
  if (activeTaskId === task.id || task.subtasks.some(subtask => subtask.id === activeTaskId)) {
    syncFocusDuration();
  }
  closeDetailPopovers();
});

saveDeadlineButton.addEventListener("click", () => {
  const task = findTask(detailsTaskId);
  if (!task || !isValidDateKey(detailDeadlineInput.value)) {
    deadlineError.textContent = "Escolha uma data limite válida.";
    detailDeadlineInput.focus();
    return;
  }
  const template = task.repeatSeriesId && findTask(task.repeatSeriesId);
  const series = template && template.repeatDaily ? template : null;
  const startDate = series ? series.repeatStartDate || series.scheduledDate : task.scheduledDate;
  if (isValidDateKey(startDate) && detailDeadlineInput.value < startDate) {
    deadlineError.textContent = "A data limite não pode ser anterior ao início da tarefa.";
    detailDeadlineInput.focus();
    return;
  }
  if (series) {
    tasks.filter(current => current.repeatSeriesId === series.id).forEach(current => {
      current.deadlineDate = detailDeadlineInput.value;
    });
    removeUnworkedOccurrencesBeyondDeadline(series, detailDeadlineInput.value);
  } else {
    task.deadlineDate = detailDeadlineInput.value;
  }
  saveTasks();
  renderTasks();
  syncDisplayedRepeatDetails();
  renderTaskDetails();
  closeDetailPopovers();
});

clearDeadlineButton.addEventListener("click", () => {
  const task = findTask(detailsTaskId);
  if (!task) return;
  const template = task.repeatSeriesId && findTask(task.repeatSeriesId);
  if (template && template.repeatDaily) {
    tasks.filter(current => current.repeatSeriesId === template.id).forEach(current => {
      current.deadlineDate = null;
    });
  } else {
    task.deadlineDate = null;
  }
  saveTasks();
  renderTasks();
  syncDisplayedRepeatDetails();
  renderTaskDetails();
  closeDetailPopovers();
});

saveReminderButton.addEventListener("click", saveTaskReminder);
saveRepeatButton.addEventListener("click", () => {
  const task = findTask(detailsTaskId);
  if (!task) return;
  const repeatDays = repeatDayInputs.filter(input => input.checked).map(input => Number(input.dataset.repeatDay));
  if (repeatDays.length > 0) {
    let template = getRepeatTemplate(task);
    if (!template) {
      if (!isValidDateKey(task.scheduledDate)) task.scheduledDate = dateKeyOffset(0);
      task.repeatDaily = true;
      task.repeatSeriesId = task.id;
      task.repeatStartDate = task.scheduledDate;
      task.isRepeatOccurrence = false;
      task.repeatArchived = false;
      template = task;
    }
    template.repeatDays = repeatDays;
  } else {
    const template = getRepeatTemplate(task);
    if (template) {
      removeUnworkedOccurrencesBeyondDeadline(template, dateKeyOffset(0));
      tasks.filter(current => current.id !== template.id && current.repeatSeriesId === template.id &&
        current.scheduledDate > dateKeyOffset(0)).forEach(current => {
        current.repeatSeriesId = null;
        current.isRepeatOccurrence = false;
        current.repeatArchived = true;
      });
      template.repeatDaily = false;
      template.repeatDays = [];
      template.repeatArchived = template !== task;
      if (template === task) template.repeatSeriesId = null;
    }
    task.repeatDaily = false;
    task.repeatDays = [];
    task.repeatSeriesId = null;
    task.repeatStartDate = null;
    task.isRepeatOccurrence = false;
  }
  if (isRecurringTask(task) && !isCurrentRecurringTask(task) &&
      activeView !== "project" && activeView !== "tasks") {
    closeTaskDetails();
  }
  saveTasks();
  renderTasks();
  syncDisplayedRepeatDetails();
  if (detailsTaskId) renderTaskDetails();
  closeDetailPopovers();
});

detailNotes.addEventListener("input", () => {
  const task = findTask(detailsTaskId);
  if (!task) return;
  updateRepeatField(task, "notes", detailNotes.value);
  saveTasks();
});

detailAddStageButton.addEventListener("click", () => {
  const isOpening = detailStageForm.hidden;
  detailStageForm.hidden = !isOpening;
  detailAddStageButton.setAttribute("aria-expanded", String(isOpening));
  if (isOpening) detailStageNameInput.focus();
});

detailStageForm.addEventListener("submit", event => {
  event.preventDefault();
  const task = findTask(detailsTaskId);
  const name = detailStageNameInput.value.trim();
  if (!task || !name) {
    detailStageNameInput.focus();
    return;
  }
  const goal = Math.min(
    MAX_POMODORO_GOAL,
    Math.max(1, Math.floor(Number(detailStageGoalInput.value) || 1))
  );
  const subtask = { id: crypto.randomUUID(), name, done: false, goal, pomos: 0, seconds: 0 };
  task.subtasks.push(subtask);
  if (!countUpDraft) activeTaskId = subtask.id;
  saveTasks();
  renderTasks();
  renderTaskDetails();
  syncFocusDuration();
  detailStageForm.reset();
  detailStageForm.hidden = true;
  detailAddStageButton.setAttribute("aria-expanded", "false");
});

pomoChoiceButtons.forEach(button => {
  button.addEventListener("click", () => updatePlannedPomos(Number(button.dataset.pomos)));
});

pomoMoreButton.addEventListener("click", () => {
  const isOpening = pomoMoreMenu.hidden;
  pomoMoreMenu.hidden = !isOpening;
  pomoMoreButton.setAttribute("aria-expanded", String(isOpening));
});

projectPickerButton.addEventListener("click", () => {
  const isOpening = projectPickerMenu.hidden;
  renderProjectPicker();
  projectPickerMenu.hidden = !isOpening;
  projectPickerButton.setAttribute("aria-expanded", String(isOpening));
});

function renderProjectColors(selectedColor) {
  projectColors.querySelectorAll(".project-color-choice").forEach(choice => choice.remove());
  PROJECT_COLORS.forEach(([color, name]) => {
    const label = document.createElement("label");
    label.className = "project-color-choice";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "project-color";
    input.value = color;
    input.checked = color === selectedColor;
    input.setAttribute("aria-label", name);
    const swatch = document.createElement("span");
    swatch.className = "project-color-swatch";
    swatch.style.backgroundColor = color;
    swatch.setAttribute("aria-hidden", "true");
    label.append(input, swatch);
    projectColors.append(label);
  });
}

createProjectButton.addEventListener("click", () => {
  editingProjectId = null;
  projectDialogTitle.textContent = "Criar projeto";
  projectSubmitButton.textContent = "Confirmar";
  projectError.textContent = "";
  projectNameInput.value = "";
  renderProjectColors(DEFAULT_PROJECT_COLOR);
  projectDialog.showModal();
  projectNameInput.focus();
});

function openProjectRename(project) {
  editingProjectId = project.id;
  projectDialogTitle.textContent = "Editar projeto";
  projectSubmitButton.textContent = "Confirmar";
  projectError.textContent = "";
  projectNameInput.value = project.name;
  renderProjectColors(project.color);
  projectDialog.showModal();
  projectNameInput.select();
}

renameProjectButton.addEventListener("click", () => {
  const project = projects.find(current => current.id === activeProjectId);
  if (!project) {
    console.error("Não foi possível encontrar o projeto para renomear.");
    return;
  }
  openProjectRename(project);
});

function openDeleteProjectDialog(project) {
  const taskCount = new Set(tasks.filter(task => task.projectId === project.id)
    .map(task => task.repeatSeriesId || task.id)).size;
  deletingProjectId = project.id;
  deleteProjectError.textContent = "";
  deleteProjectDescription.textContent = `Excluir "${project.name}" e ${taskCount} ${taskCount === 1 ? "tarefa" : "tarefas"}? Esta ação não pode ser desfeita.`;
  deleteProjectDialog.showModal();
  cancelDeleteProjectButton.focus();
}

cancelProjectButton.addEventListener("click", () => projectDialog.close());
cancelDeleteProjectButton.addEventListener("click", () => deleteProjectDialog.close());

deleteProjectForm.addEventListener("submit", event => {
  event.preventDefault();
  const project = projects.find(current => current.id === deletingProjectId);
  if (!project) {
    deleteProjectError.textContent = "Não foi possível encontrar este projeto.";
    return;
  }
  const removedTasks = tasks.filter(task => task.projectId === project.id);
  const removedIds = new Set(removedTasks.map(task => task.id));
  if (countUpDraft && removedIds.has(countUpDraft.taskId)) {
    deleteProjectError.textContent = "Finalize a contagem antes de excluir este projeto.";
    return;
  }
  const removedDatesBySeries = new Map();
  removedTasks.forEach(task => {
    if (task.isRepeatOccurrence && task.repeatSeriesId &&
        !removedIds.has(task.repeatSeriesId) && isValidDateKey(task.scheduledDate)) {
      if (!removedDatesBySeries.has(task.repeatSeriesId)) {
        removedDatesBySeries.set(task.repeatSeriesId, new Set());
      }
      removedDatesBySeries.get(task.repeatSeriesId).add(task.scheduledDate);
    }
  });
  const remainingTasks = tasks.filter(task => !removedIds.has(task.id)).map(task => {
    if (task.isRepeatOccurrence && removedIds.has(task.repeatSeriesId)) {
      return { ...task, repeatSeriesId: null, isRepeatOccurrence: false };
    }
    if (removedDatesBySeries.has(task.id)) {
      return {
        ...task,
        repeatExcludedDates: [...new Set([...task.repeatExcludedDates, ...removedDatesBySeries.get(task.id)])]
      };
    }
    return task;
  });
  const remainingProjects = projects.filter(current => current.id !== project.id);
  let oldTasks;
  let oldProjects;
  try {
    oldTasks = localStorage.getItem(STORAGE_KEY);
    oldProjects = localStorage.getItem(PROJECTS_STORAGE_KEY);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(remainingTasks));
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(remainingProjects));
  } catch (error) {
    console.error("Não foi possível excluir o projeto.", error);
    if (oldTasks !== undefined && oldProjects !== undefined) {
      try {
        if (oldTasks === null) localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, oldTasks);
        if (oldProjects === null) localStorage.removeItem(PROJECTS_STORAGE_KEY);
        else localStorage.setItem(PROJECTS_STORAGE_KEY, oldProjects);
      } catch (restoreError) {
        console.error("Não foi possível restaurar os dados após a falha na exclusão.", restoreError);
        deleteProjectError.textContent = "A exclusão falhou e não foi possível restaurar os dados salvos. Verifique o armazenamento do navegador.";
        return;
      }
    }
    deleteProjectError.textContent = "Não foi possível salvar a exclusão. Verifique o armazenamento do navegador e tente novamente.";
    return;
  }

  const activeTarget = findTarget(activeTaskId);
  if (activeTarget && removedIds.has(activeTarget.task.id)) {
    stopTimer();
    activeTaskId = null;
    syncFocusDuration();
  }
  if (removedIds.has(detailsTaskId)) closeTaskDetails();
  if (removedIds.has(subtaskFormTaskId)) subtaskFormTaskId = null;
  if (newTaskProjectOverride === project.id) newTaskProjectOverride = undefined;
  tasks = remainingTasks;
  projects = remainingProjects;
  if (activeView === "project" && activeProjectId === project.id) {
    activeView = "today";
    activeProjectId = null;
    taskDateInput.value = dateKeyOffset(0);
    navButtons.forEach(button => {
      const selected = button.dataset.view === "today";
      button.classList.toggle("is-active", selected);
      if (selected) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
  }
  deleteProjectDialog.close();
  deletingProjectId = null;
  renderTasks();
  renderStatistics();
});

projectForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = projectNameInput.value.trim();
  if (!name) {
    projectNameInput.focus();
    return;
  }
  const colorInput = projectColors.querySelector('input[name="project-color"]:checked');
  const color = colorInput && colorInput.value;
  if (!PROJECT_COLORS.some(([value]) => value === color)) {
    projectError.textContent = "Escolha uma cor para o projeto.";
    return;
  }
  if (projects.some(project =>
    project.id !== editingProjectId &&
    project.name.toLocaleLowerCase("pt-BR") === name.toLocaleLowerCase("pt-BR")
  )) {
    projectError.textContent = "Já existe um projeto com esse nome.";
    projectNameInput.focus();
    return;
  }

  const isEditing = editingProjectId !== null;
  let project;
  if (editingProjectId !== null) {
    const previous = projects.find(current => current.id === editingProjectId);
    if (!previous) {
      projectError.textContent = "Não foi possível encontrar este projeto.";
      return;
    }
    project = { ...previous, name, color };
  } else {
    project = {
      id: crypto.randomUUID(),
      name,
      color,
      completed: false
    };
  }
  const nextProjects = isEditing
    ? projects.map(current => current.id === project.id ? project : current)
    : [...projects, project];
  if (!saveProjects(nextProjects)) {
    projectError.textContent = "Não foi possível salvar o projeto. Verifique o armazenamento do navegador.";
    return;
  }
  projects = nextProjects;
  if (!isEditing) {
    activeProjectId = project.id;
    activeView = "project";
    homeView.hidden = false;
    statisticsView.hidden = true;
    newTaskProjectOverride = undefined;
    navButtons.forEach(button => {
      button.classList.remove("is-active");
      button.removeAttribute("aria-current");
    });
  }
  projectDialog.close();
  renderTasks();
  if (isEditing && detailsTaskId) renderTaskDetails();
  if (!isEditing) taskInput.focus();
});

document.addEventListener("click", event => {
  if (!projectList.contains(event.target)) closeProjectMenus();
  if (!pomoMoreMenu.contains(event.target) && !pomoMoreButton.contains(event.target)) {
    pomoMoreMenu.hidden = true;
    pomoMoreButton.setAttribute("aria-expanded", "false");
  }
  if (!projectPickerMenu.contains(event.target) && !projectPickerButton.contains(event.target)) {
    projectPickerMenu.hidden = true;
    projectPickerButton.setAttribute("aria-expanded", "false");
  }
  const isInsideDetailPopover = [
    pomoConfigPopover,
    schedulePopover,
    deadlinePopover,
    detailProjectMenu,
    reminderPopover,
    repeatPopover,
    detailPomodoroButton,
    detailScheduleButton,
    detailDeadlineButton,
    detailProjectButton,
    detailReminderButton,
    repeatButton
  ].some(element => element.contains(event.target));
  if (!isInsideDetailPopover) closeDetailPopovers();
  if (
    !taskDetailsPanel.hidden &&
    !taskDetailsPanel.contains(event.target) &&
    !event.target.closest(".task-select")
  ) {
    closeTaskDetails();
  }
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const openButton = projectList.querySelector('.project-options-button[aria-expanded="true"]');
  if (openButton) {
    closeProjectMenus();
    openButton.focus();
  }
});

document.addEventListener("click", event => {
  const cancelButton = event.target.closest("[data-close-popover]");
  if (!cancelButton) return;
  closeDetailPopovers();
});

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = taskInput.value.trim();
  if (!name) {
    taskInput.focus();
    return;
  }

  const requestedPomos = Math.floor(Number(taskPomosInput.value));
  const plannedPomos = Math.min(MAX_POMODORO_GOAL, Math.max(1, Number.isFinite(requestedPomos) ? requestedPomos : 1));
  const scheduledDate = isValidDateKey(taskDateInput.value)
    ? taskDateInput.value
    : defaultScheduledDate();
  const task = {
    id: crypto.randomUUID(),
    name,
    done: false,
    scheduledDate,
    deadlineDate: null,
    projectId: newTaskProjectOverride === undefined
      ? getDefaultNewTaskProject()
      : newTaskProjectOverride,
    plannedPomos,
    focusDurationMinutes: modes.focus.duration / 60,
    pomos: 0,
    seconds: 0,
    repeatDaily: false,
    repeatDays: [],
    repeatExcludedDates: [],
    repeatSeriesId: null,
    repeatStartDate: null,
    reminderAt: null,
    reminderSent: false,
    notes: "",
    subtasks: []
  };
  tasks.push(task);
  if (!countUpDraft) activeTaskId = task.id;
  taskInput.value = "";
  taskDateInput.value = defaultScheduledDate();
  newTaskProjectOverride = undefined;
  updatePlannedPomos(1);
  saveTasks();
  renderTasks();
  taskInput.focus();
});

taskSearchInput.addEventListener("input", () => {
  taskSearchQuery = taskSearchInput.value;
  renderTasks();
});

recoverCountUpDraft();
taskDateInput.value = defaultScheduledDate();
renderPomoMoreMenu();
updatePlannedPomos(1);
setRunning(false);
renderTimer();
renderTasks();
renderStatistics();
updateCycle();
checkTaskReminders();
reminderIntervalId = window.setInterval(checkTaskReminders, 15000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) checkTaskReminders();
});