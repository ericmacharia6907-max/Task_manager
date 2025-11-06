// Live Instant Search
const searchInput = document.getElementById('live-search');
const taskList = document.getElementById('taskList');

searchInput.addEventListener('input', () => {
  const filter = searchInput.value.toLowerCase();
  const tasks = taskList.getElementsByTagName('li');
  for (const task of tasks) {
    const text = task.querySelector('.task-text').textContent.toLowerCase();
    const category = task.querySelector('.category-label').textContent.toLowerCase();
    task.style.display = (text.includes(filter) || category.includes(filter)) ? '' : 'none';
  }
});

// Theme toggler
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.documentElement.classList.toggle('light');
  themeToggle.textContent = document.documentElement.classList.contains('light') ? '🌞' : '🌙';
});

// Bulk selection and actions
const bulkComplete = document.getElementById('bulk-complete');
const bulkDelete = document.getElementById('bulk-delete');

function getSelectedTaskIds() {
  return Array.from(document.querySelectorAll('.select-task:checked'))
    .map(cb => cb.closest('li').getAttribute('data-task-id'));
}
bulkComplete.addEventListener('click', () => {
  const ids = getSelectedTaskIds();
  ids.forEach(id => fetch('/toggle/' + id).then(() => location.reload()));
});
bulkDelete.addEventListener('click', () => {
  const ids = getSelectedTaskIds();
  ids.forEach(id => fetch('/delete/' + id).then(() => location.reload()));
});

// Toggle complete button
taskList.addEventListener('click', e => {
  if (e.target.classList.contains('toggle')) {
    const li = e.target.closest('li');
    fetch('/toggle/' + li.dataset.taskId).then(() => location.reload());
  }
});

// Delete button
taskList.addEventListener('click', e => {
  if (e.target.classList.contains('deleteBtn')) {
    const li = e.target.closest('li');
    fetch('/delete/' + li.dataset.taskId).then(() => location.reload());
  }
});

// Edit Modal Logic
const modal = document.getElementById('edit-modal');
let editingId = null;

taskList.addEventListener('click', e => {
  if (e.target.classList.contains('editBtn')) {
    const li = e.target.closest('li');
    editingId = li.dataset.taskId;
    const task = tasksData.find(t => t.id == editingId);
    document.getElementById('edit-text').value = task.text;
    document.getElementById('edit-category').value = task.category;
    modal.classList.remove('hidden');
  }
});
document.getElementById('modal-cancel').onclick = () => modal.classList.add('hidden');
document.getElementById('edit-form').onsubmit = function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  fetch(`/edit/${editingId}`, {
    method: 'POST',
    body: formData
  }).then(() => location.reload());
  modal.classList.add('hidden');
};

// Animate adding tasks
document.querySelectorAll('#taskList .task-row').forEach(row => {
  row.style.animation = 'task-in 0.55s';
});
