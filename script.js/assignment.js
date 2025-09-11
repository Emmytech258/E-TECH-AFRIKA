// Fetch assignments (todos) from JSONPlaceholder
fetch("https://jsonplaceholder.typicode.com/todos?_limit=10") // limit to 10 items for demo
  .then((res) => res.json())
  .then((todos) => {
    const list = document.getElementById("assignmentsList");
    list.innerHTML = todos
      .map(
        (todo) => `
      <li class="p-4 flex justify-between items-center">
        <div>
          <p class="font-medium text-gray-700 capitalize">${todo.title}</p>
          <p class="text-gray-500 text-sm">Due: Sept ${
            Math.floor(Math.random() * 30) + 1
          }, 2025</p>
        </div>
        <span class="text-xs px-2 py-1 rounded 
          ${
            todo.completed
              ? "bg-green-100 text-green-800"
              : "bg-yellow-100 text-yellow-800"
          }">
          ${todo.completed ? "Completed" : "Pending"}
        </span>
      </li>
    `
      )
      .join("");
  })
  .catch((err) => {
    console.error("Error fetching assignments:", err);
    document.getElementById("assignmentsList").innerHTML =
      '<li class="p-4 text-red-500">Failed to load assignments.</li>';
  });
