const STORAGE_KEY = 'task_simple_list';

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentFilter = 'all';

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const totalCount = document.getElementById('totalCount');
const todoCount = document.getElementById('todoCount');
const doneCount = document.getElementById('doneCount');

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  const filtered = tasks.filter(t => {
    if (currentFilter === 'todo') return !t.done;
    if (currentFilter === 'done') return t.done;
    return true;
  });
  taskList.innerHTML = '';
  if (filtered.length === 0) {
    taskList.innerHTML = '<li class="empty-tip">✨ 暂无任务，添加一条吧</li>';
  } else {
    filtered.forEach(t => {
      const li = document.createElement('li');
      li.className = 'task-item';
      li.innerHTML = `
        <input type="checkbox" ${t.done ? 'checked' : ''}>
        <span class="task-text ${t.done ? 'done' : ''}">${t.text}</span>
        <button class="delete-btn">✕</button>
      `;
      const cb = li.querySelector('input[type="checkbox"]');
      cb.addEventListener('change', () => {
        t.done = cb.checked;
        save();
        render();
      });
      const del = li.querySelector('.delete-btn');
      del.addEventListener('click', () => {
        tasks = tasks.filter(item => item !== t);
        save();
        render();
      });
      taskList.appendChild(li);
    });
  }
  const total = tasks.length;
  const todo = tasks.filter(t => !t.done).length;
  const done = tasks.filter(t => t.done).length;
  totalCount.textContent = total;
  todoCount.textContent = todo;
  doneCount.textContent = done;
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  save();
  render();
  taskInput.value = '';
  taskInput.focus();
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

render();
