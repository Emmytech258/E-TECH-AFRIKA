// script.js/assignments.js
const assignmentsList = document.getElementById('assignmentsList');

async function loadAssignments() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=6');
    const assignments = await res.json();

    assignmentsList.innerHTML = assignments.map(task => `
      <li class="bg-white p-4 rounded-lg shadow flex justify-between items-center">
        <span>${task.title}</span>
        <span class="text-sm ${task.completed ? 'text-green-600' : 'text-orange-600'}">
          ${task.completed ? 'Completed' : 'Pending'}
        </span>
      </li>
    `).join('');
  } catch (err) {
    assignmentsList.innerHTML = `<p class="text-red-500">Failed to load assignments</p>`;
  }
}

if (assignmentsList) loadAssignments();
