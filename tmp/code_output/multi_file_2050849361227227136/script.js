// script.js — 任务记录交互：增、删、完成切换、筛选、本地存储
(function() {
  'use strict';

  // DOM 元素
  const taskForm = document.getElementById('task-form');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');
  const emptyState = document.getElementById('empty-state');
  const taskCount = document.getElementById('task-count');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // 当前筛选状态: 'all' | 'active' | 'completed'
  let currentFilter = 'all';
  // 任务数据存储 (数组对象)
  let tasks = [];

  // ---------- 初始示例任务 (为了展示布局) ----------
  const initialTasks = [
    { id: '1', text: '完成项目提案初稿', completed: false },
    { id: '2', text: '阅读《设计模式》第三章', completed: true },
    { id: '3', text: '整理工作台和书架', completed: false },
    { id: '4', text: '回复团队邮件', completed: false },
  ];

  // ---------- 工具函数 ----------
  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
  }

  // 保存到 localStorage
  function saveTasks() {
    try {
      localStorage.setItem('taskRecordTasks', JSON.stringify(tasks));
    } catch (e) {
      // 如果存储失败（隐私模式等），忽略
    }
  }

  // 加载 localStorage 数据，如果没有则使用初始示例
  function loadTasks() {
    const stored = localStorage.getItem('taskRecordTasks');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // 简单验证: 必须是数组
        if (Array.isArray(parsed)) {
          tasks = parsed;
          return;
        }
      } catch (e) {
        // 解析失败，则使用默认
      }
    }
    // 若无存储，使用初始数据
    tasks = initialTasks.map(t => ({ ...t }));
  }

  // ---------- 渲染任务列表 (根据 currentFilter) ----------
  function renderTasks() {
    // 根据 filter 筛选
    let filteredTasks = tasks;
    if (currentFilter === 'active') {
      filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === 'completed') {
      filteredTasks = tasks.filter(task => task.completed);
    }

    // 清空列表
    taskList.innerHTML = '';

    if (filteredTasks.length === 0) {
      // 显示空状态 (CSS 控制显示)
      taskList.classList.add('empty-active'); // 辅助隐藏, 但我们用 empty 状态展示
      // 确保空状态可见 (列表隐藏)
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
      taskList.classList.remove('empty-active');

      // 渲染每个任务
      filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        // checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-check';
        checkbox.checked = task.completed;
        checkbox.setAttribute('aria-label', `标记任务 "${task.text}" 为${task.completed ? '未完成' : '已完成'}`);

        // 任务文本
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        // 删除按钮
        const delBtn = document.createElement('button');
        delBtn.className = 'task-delete';
        delBtn.setAttribute('aria-label', `删除任务 "${task.text}"`);
        delBtn.innerHTML = '✕';

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);

        // 事件: checkbox 切换完成状态
        checkbox.addEventListener('change', function(e) {
          const id = li.dataset.id;
          const targetTask = tasks.find(t => t.id === id);
          if (targetTask) {
            targetTask.completed = checkbox.checked;
            // 重新渲染 (同时更新本地存储)
            saveTasks();
            renderTasks(); 
            // 注意: 重新渲染后 filter 状态保持
            updateFilterBtnActive();
          }
        });

        // 事件: 删除任务
        delBtn.addEventListener('click', function(e) {
          const id = li.dataset.id;
          tasks = tasks.filter(t => t.id !== id);
          saveTasks();
          renderTasks();
          updateFilterBtnActive();
        });

        taskList.appendChild(li);
      });
    }

    // 更新任务计数
    updateTaskCount();

    // 存储最终数据 (已在增删改中调用save, 但为了保险)
    saveTasks();
  }

  // 更新任务计数
  function updateTaskCount() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;
    let displayText = '';
    if (currentFilter === 'all') displayText = `${total} 项任务`;
    else if (currentFilter === 'active') displayText = `${active} 项未完成`;
    else if (currentFilter === 'completed') displayText = `${completed} 项已完成`;
    taskCount.textContent = displayText;
  }

  // 更新筛选按钮高亮
  function updateFilterBtnActive() {
    filterBtns.forEach(btn => {
      const filter = btn.dataset.filter;
      if (filter === currentFilter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // ---------- 添加新任务 ----------
  function addNewTask(text) {
    if (!text.trim()) return false;
    const newTask = {
      id: generateId(),
      text: text.trim(),
      completed: false,
    };
    tasks.push(newTask);
    saveTasks();
    // 如果当前筛选是 'completed'，新添加的任务不会显示，但我们为了体验，自动切换到 'all' 或 'active'
    if (currentFilter === 'completed') {
      currentFilter = 'all';
    }
    renderTasks();
    updateFilterBtnActive();
    return true;
  }

  // ---------- 事件绑定 ----------
  // 表单提交
  taskForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const rawText = taskInput.value;
    if (rawText.trim() === '') {
      // 简单提示
      taskInput.placeholder = '任务内容不能为空';
      taskInput.focus();
      return;
    }
    addNewTask(rawText);
    taskInput.value = '';
    taskInput.placeholder = '写一个任务，比如 “整理笔记”';
    taskInput.focus();
  });

  // 筛选按钮
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const filter = this.dataset.filter;
      if (filter === currentFilter) return;
      currentFilter = filter;
      updateFilterBtnActive();
      renderTasks();
    });
  });

  // ---------- 初始化 ----------
  loadTasks();
  renderTasks();
  // 设置默认筛选高亮 (全部)
  currentFilter = 'all';
  updateFilterBtnActive();
  // 确保空状态显示正确
  if (tasks.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
  }

})();