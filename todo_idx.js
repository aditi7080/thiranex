const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const priority = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

function addTask() {
    const text = taskInput.value.trim();
    const date = taskDate.value;
    const priorityValue = priority.value;

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text,
        date,
        priority: priorityValue,
        completed: false
    });

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";

    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    tasks.forEach((task, index) => {

        if (!task.text.toLowerCase().includes(searchText)) {
            return;
        }

        const li = document.createElement("li");

        li.className = `task priority-${task.priority}`;

        li.innerHTML = `
            <div class="task-info">
                <span class="task-title ${task.completed ? "completed" : ""}">
                    ${task.text}
                </span>

                <span class="task-date">
                    📅 ${task.date || "No Due Date"}
                </span>
            </div>

            <div class="actions">
                <button class="complete-btn"
                    onclick="toggleTask(${index})">
                    ${task.completed ? "↩" : "✓"}
                </button>

                <button class="edit-btn"
                    onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function editTask(index) {

    const newText = prompt(
        "Edit Task:",
        tasks[index].text
    );

    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();

        saveTasks();
        renderTasks();
    }
}

function deleteTask(index) {

    if (confirm("Delete this task?")) {
        tasks.splice(index, 1);

        saveTasks();
        renderTasks();
    }
}

function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent =
        total;

    document.getElementById("completedTasks").textContent =
        completed;

    document.getElementById("pendingTasks").textContent =
        pending;
}

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

searchInput.addEventListener("input", renderTasks);