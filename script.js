// Select elements
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";

  // Sort by start time for timeline view
  tasks.sort((a, b) => a.start.localeCompare(b.start));

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <strong>${task.subject}</strong> (${task.start} - ${task.end})
      <div class="task-actions">
        <button class="action-btn complete-btn" onclick="toggleComplete(${index})">
          ${task.completed ? "Undo" : "Complete"}
        </button>
        <button class="action-btn delete-btn" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;

    taskList.appendChild(li);

    // Reminder feature: alert when task is starting
    setReminder(task);
  });
}

// Add task
taskForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const subject = document.getElementById("subject").value.trim();
  const startTime = document.getElementById("startTime").value;
  const endTime = document.getElementById("endTime").value;

  if (!subject || !startTime || !endTime) {
    alert("Please fill all fields!");
    return;
  }

  // Add new task
  tasks.push({ subject, start: startTime, end: endTime, completed: false });
  saveTasks();

  // Reset form
  taskForm.reset();

  renderTasks();
});

// Toggle completion
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// Reminder function
function setReminder(task) {
  const now = new Date();
  const today = now.toISOString().split("T")[0];

  const taskStart = new Date(`${today}T${task.start}`);
  const timeDiff = taskStart - now;

  if (timeDiff > 0 && timeDiff < 60000) { // within 1 minute
    setTimeout(() => {
      alert(`⏰ Reminder: Time to start "${task.subject}"!`);
    }, timeDiff);
  }
}

// Initial render
renderTasks();
