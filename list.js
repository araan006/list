function post() {
  const searchBx = document.getElementById('search');
  const container = document.getElementById('container');
  const taskText = searchBx.value.trim();

  if (taskText === '') {
    return;
  }

  // Create elements
  const p = document.createElement('p');
  const li = document.createElement('li');
  const btn1 = document.createElement('button');
  const btn2 = document.createElement('button');

  // Set content
  p.textContent = taskText;
  li.textContent = new Date().toLocaleString();
  btn1.textContent = 'Edit';
  btn2.textContent = 'Remove';

  // Use classes for repeated elements (keeps IDs unique)
  p.className = 'para';
  li.className = 'date';
  btn1.className = 'edit-btn';
  btn2.className = 'remove-btn';

  container.appendChild(p);
  container.appendChild(li);
  container.appendChild(btn1);
  container.appendChild(btn2);

  // Edit task + refresh timestamp
  btn1.addEventListener('click', function () {
    const update = prompt('Enter new task:', p.textContent);
    if (update === null || update.trim() === '') {
      return;
    }

    p.textContent = update.trim();
    li.textContent = new Date().toLocaleString();
  });

  // Remove this task entry
  btn2.addEventListener('click', function () {
    p.remove();
    li.remove();
    btn1.remove();
    btn2.remove();
  });

  searchBx.value = '';
}

function del() {
  const container = document.getElementById('container');
  container.innerHTML = '';
}