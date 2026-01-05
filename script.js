function addTask() {
  const input = document.getElementById('taskInput');
  const taskValue = input.value.trim();
  
  if (taskValue === '') return;

  const li = document.createElement('li');
  // Note: using class "task-text" for the overflow fix
  li.innerHTML = `
    <span class="task-text">${taskValue}</span>
    <span class="delete-btn" style="cursor:pointer; color:#ff5252; font-weight:bold;">&times;</span>
  `;

  li.addEventListener('click', function(e) {
    if (e.target.classList.contains('delete-btn')) {
      li.remove();
    } else {
      li.classList.toggle('completed');
    }
  });

  document.getElementById('taskList').appendChild(li);
  input.value = ''; 
}

function clearAll() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    document.getElementById('taskList').innerHTML = '';
  }
}