// script.js — 任务记录应用逻辑
// 采用模块化思维，所有功能基于原生 DOM API

(function() {
  "use strict";

  // ---------- DOM 引用 ----------
  const taskInput = document.getElementById('taskInput');
  const addButton = document.getElementById('addButton');
  const taskList = document.getElementById('taskList');
  const taskCounter = document.getElementById('taskCounter');
  const emptyPlaceholder = document.getElementById('emptyPlaceholder');
  const clearCompletedBtn = document.getElementById('clearCompletedBtn');
  const filterButtons = document.querySelectorAll('.filter-btn');

  // ---------- 状态管理 ----------
  // tasks 数组：存储任务对象 { id, text, completed }
  let tasks = [];
  let currentFilter = 'all'; // 'all' | 'active' | 'completed'

  // ---------- 辅助函数 ----------
  // 生成短UID (仅用于演示)
  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
  }

  // 更新计数器及空状态显示
  function updateUIStatus() {
    const total = tasks.length;
    const completedCount = tasks.filter(t => t.completed).length;
    const activeCount = total - completedCount;

    // 更新计数器文本
    let displayText = '';
    if (currentFilter === 'all') displayText = `${total} 项任务`;
    else if (currentFilter === 'active') displayText = `${activeCount} 项待办`;
    else if (currentFilter === 'completed') displayText = `${completedCount} 项已完成`;
    taskCounter.textContent = displayText || '0 项任务';

    // 空状态显示逻辑：当过滤后列表为空时显示占位
    const filteredTasks = getFilteredTasks();
    const isEmpty = filteredTasks.length === 0;
    emptyPlaceholder.style.display = isEmpty ? 'block' : 'none';
    taskList.style.display = isEmpty ? 'none' : 'block';

    // 根据是否有已完成任务，决定清除按钮是否可用 (视觉)
    const hasCompleted = tasks.some(t => t.completed);
    clearCompletedBtn.style.opacity = hasCompleted ? 1 : 0.4;
    clearCompletedBtn.style.pointerEvents = hasCompleted ? 'auto' : 'none';
  }

  // 根据当前筛选条件获取任务子集
  function getFilteredTasks() {
    if (currentFilter === 'all') return tasks;
    if (currentFilter === 'active') return tasks.filter(t => !t.completed);
    if (currentFilter === 'completed') return tasks.filter(t => t.completed);
    return tasks;
  }

  // ---------- 渲染任务列表 ----------
  function renderTasks() {
    // 清空列表 (保留DOM轻量)
    while (taskList.firstChild) {
      taskList.removeChild(taskList.firstChild);
    }

    const filtered = getFilteredTasks();

    if (filtered.length === 0) {
      updateUIStatus();
      return;
    }

    // 创建文档片段优化性能
    const fragment = document.createDocumentFragment();

    filtered.forEach(task => {
      const li = document.createElement('li');
      li.className = 'task-item' + (task.completed ? ' completed' : '');
      li.dataset.id = task.id;

      // 复选框
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'task-checkbox';
      checkbox.checked = task.completed;
      checkbox.setAttribute('aria-label', `标记任务 "${task.text}" 为${task.completed ? '未完成' : '已完成'}`);

      // 任务文本
      const textSpan = document.createElement('span');
      textSpan.className = 'task-text';
      textSpan.textContent = task.text;

      // 删除按钮
      const delBtn = document.createElement('button');
      delBtn.className = 'delete-btn';
      delBtn.setAttribute('aria-label', `删除任务: ${task.text}`);
      delBtn.innerHTML = '×';

      // 事件绑定
      checkbox.addEventListener('change', function(e) {
        e.stopPropagation();
        toggleTaskCompletion(task.id);
      });

      textSpan.addEventListener('click', function() {
        toggleTaskCompletion(task.id);
      });

      delBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        deleteTask(task.id);
      });

      li.append(checkbox, textSpan, delBtn);
      fragment.appendChild(li);
    });

    taskList.appendChild(fragment);
    updateUIStatus();
  }

  // ---------- 核心操作 ----------
  // 添加任务
  function addTask(text) {
    const trimmed = text.trim();
    if (!trimmed) {
      taskInput.focus();
      return false;
    }

    const newTask = {
      id: generateId(),
      text: trimmed,
      completed: false
    };
    tasks.push(newTask);
    taskInput.value = '';
    taskInput.focus();
    renderTasks();
    return true;
  }

  // 切换完成状态
  function toggleTaskCompletion(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      renderTasks();
    }
  }

  // 删除单条任务
  function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
  }

  // 清除所有已完成
  function clearCompleted() {
    const hasCompleted = tasks.some(t => t.completed);
    if (!hasCompleted) return;
    tasks = tasks.filter(t => !t.completed);
    renderTasks();
  }

  // ---------- 筛选切换 ----------
  function setFilter(filter) {
    currentFilter = filter;
    // 更新按钮状态
    filterButtons.forEach(btn => {
      const btnFilter = btn.dataset.filter;
      if (btnFilter === filter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    renderTasks();
  }

  // ---------- 初始化占位任务 ----------
  function initSampleTasks() {
    const sample = [
      { id: generateId(), text: '阅读设计文档并整理反馈', completed: false },
      { id: generateId(), text: '完成产品需求评审会议', completed: true },
      { id: generateId(), text: '优化列表页加载性能', completed: false },
      { id: generateId(), text: '撰写周报并发送给团队', completed: false },
    ];
    tasks = sample;
    renderTasks();
  }

  // ---------- 事件绑定 ----------
  // 添加按钮点击
  addButton.addEventListener('click', function() {
    addTask(taskInput.value);
  });

  // 输入框按 Enter 添加
  taskInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTask(taskInput.value);
    }
  });

  // 筛选按钮
  filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const filter = this.dataset.filter;
      setFilter(filter);
    });
  });

  // 清除已完成
  clearCompletedBtn.addEventListener('click', clearCompleted);

  // ---------- 启动 ----------
  initSampleTasks();
  // 默认全部筛选已经激活
  setFilter('all');

})();