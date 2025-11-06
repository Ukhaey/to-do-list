const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const prioritySelect = document.getElementById("prioritySelect");
const priorityFilter = document.getElementById("priorityFilter");
const clearAllBtn = document.getElementById("clearAllBtn");
const editModal = document.getElementById("editModal");
const editTaskInput = document.getElementById("editTaskInput");
const saveEditBtn = document.getElementById("saveEditBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = null;

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  let filtered = tasks.filter(task => {
    const matchesSearch = task.text.toLowerCase().includes(searchInput.value.toLowerCase());
    const matchesStatus = filterSelect.value === "all" ||
      (filterSelect.value === "completed" && task.completed) ||
      (filterSelect.value === "pending" && !task.completed);
    const matchesPriority = priorityFilter.value === "all" || task.priority === priorityFilter.value;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  filtered.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.priority}`;
    li.innerHTML = `
      <div>
        <input type="checkbox" ${task.completed ? "checked" : ""} class="mr-2 toggle-complete">
        <span class="task-text ${task.completed ? "completed" : ""}">${task.text}</span>
        <p class="text-xs text-gray-500">Created: ${task.date}</p>
      </div>
      <div class="task-actions flex items-center">
        <button class="text-blue-500 edit-btn flex items-center hover:text-blue-700 transition">
          <i class="fas fa-pencil-alt"></i> Edit
        </button>
        <button class="text-red-500 delete-btn flex items-center hover:text-red-700 transition">
          <i class="fas fa-trash"></i> Delete
        </button>
      </div>
    `;

    li.querySelector(".toggle-complete").addEventListener("change", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    li.querySelector(".edit-btn").addEventListener("click", () => {
      editIndex = index;
      editTaskInput.value = task.text;
      editModal.classList.remove("hidden");
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(li);
  });
}

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return alert("Please enter a task!");

  const newTask = {
    text,
    completed: false,
    priority: prioritySelect.value,
    date: new Date().toLocaleDateString(),
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskInput.value = "";
});

saveEditBtn.addEventListener("click", () => {
  const newText = editTaskInput.value.trim();
  if (newText && editIndex !== null) {
    tasks[editIndex].text = newText;
    saveTasks();
    renderTasks();
    editModal.classList.add("hidden");
  }
});

searchInput.addEventListener("input", renderTasks);
filterSelect.addEventListener("change", renderTasks);
priorityFilter.addEventListener("change", renderTasks);

clearAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to clear all tasks?")) {
    tasks = [];
    saveTasks();
    renderTasks();
  }
});

renderTasks();
