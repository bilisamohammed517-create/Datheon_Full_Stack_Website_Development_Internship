// Get elements from the HTML page
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const searchInput = document.getElementById("searchInput");
const submitButton = document.getElementById("submitButton");
const filterButtons = document.querySelectorAll(".filter-button");

// Each task will be stored as an object in this array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";
let editingTaskId = null;

// Save tasks in the browser
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Show tasks on the page
function displayTasks() {
    taskList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    let filteredTasks = tasks.filter(function(task) {
        const matchesSearch = task.title.toLowerCase().includes(searchText);

        if (currentFilter === "active") {
            return !task.completed && matchesSearch;
        } else if (currentFilter === "completed") {
            return task.completed && matchesSearch;
        }

        return matchesSearch;
    });

    taskCount.textContent = filteredTasks.length + " tasks";

    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<p class="empty-message">No tasks found.</p>';
        return;
    }

    filteredTasks.forEach(function(task) {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        let taskDate = task.dueDate ? task.dueDate : "No due date";

        taskItem.innerHTML = `
            <div class="task-info">
                <h3 class="task-title"></h3>
                <div class="task-details">${task.category} | ${taskDate}</div>
            </div>

            <div class="task-actions">
                <button class="complete-button" data-id="${task.id}">
                    ${task.completed ? "Undo" : "Complete"}
                </button>
                <button class="edit-button" data-id="${task.id}">Edit</button>
                <button class="delete-button" data-id="${task.id}">Delete</button>
            </div>
        `;

        // Use textContent for the task title
        taskItem.querySelector(".task-title").textContent = task.title;

        taskList.appendChild(taskItem);
    });
}

// Add a new task or update an existing task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task.");
        return;
    }

    if (editingTaskId === null) {
        const newTask = {
            id: Date.now(),
            title: title,
            category: categoryInput.value,
            dueDate: dateInput.value,
            completed: false
        };

        tasks.push(newTask);
    } else {
        tasks = tasks.map(function(task) {
            if (task.id === editingTaskId) {
                task.title = title;
                task.category = categoryInput.value;
                task.dueDate = dateInput.value;
            }

            return task;
        });

        editingTaskId = null;
        submitButton.textContent = "Add Task";
    }

    saveTasks();
    displayTasks();
    taskForm.reset();
});

// Handle Complete, Undo, Edit, and Delete buttons
taskList.addEventListener("click", function(event) {
    const taskId = Number(event.target.dataset.id);

    if (!taskId) {
        return;
    }

    if (event.target.classList.contains("complete-button")) {
        tasks = tasks.map(function(task) {
            if (task.id === taskId) {
                task.completed = !task.completed;
            }

            return task;
        });
    }

    if (event.target.classList.contains("delete-button")) {
        const confirmDelete = confirm("Do you want to delete this task?");

        if (confirmDelete) {
            tasks = tasks.filter(function(task) {
                return task.id !== taskId;
            });
        }
    }

    if (event.target.classList.contains("edit-button")) {
        const taskToEdit = tasks.find(function(task) {
            return task.id === taskId;
        });

        taskInput.value = taskToEdit.title;
        categoryInput.value = taskToEdit.category;
        dateInput.value = taskToEdit.dueDate;

        editingTaskId = taskId;
        submitButton.textContent = "Update Task";
        taskInput.focus();
        return;
    }

    saveTasks();
    displayTasks();
});

// Change between All, Active, and Completed
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
        currentFilter = button.dataset.filter;

        displayTasks();
    });
});

// Search tasks while typing
searchInput.addEventListener("input", displayTasks);

// Show saved tasks when the page opens
displayTasks();
