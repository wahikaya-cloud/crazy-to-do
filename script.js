// script.js
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const addBtn = document.getElementById('addBtn');

// Načti uložené úkoly
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  savedTasks.forEach(text => createTask(text));
};

// Přidání úkolu klikem nebo Enterem
addBtn.addEventListener('click', () => {
  addTask();
  launchConfetti(); // Spustí konfety
});

taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTask();
    launchConfetti(); // Spustí konfety
  }
});

function addTask() {
  const text = taskInput.value.trim();
  if (text === '') return;

  createTask(text);
  saveTask(text);
  taskInput.value = '';
}

function createTask(text) {
  const li = document.createElement('li');
  li.textContent = text;

  li.addEventListener('click', () => {
    li.classList.toggle('done');
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.innerHTML = '🗑️';
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
    removeTask(text);
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

function saveTask(text) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(text);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function removeTask(text) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.filter(t => t !== text);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function launchConfetti() {
  confetti({
    particleCount: 150,
    spread: 180,
    origin: { y: 0.6 }
  });
}