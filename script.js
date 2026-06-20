// Load saved tasks
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {

    taskList.innerHTML = "";

    const filtered = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filtered.forEach(task => {

        const li = document.createElement("li");

        const text = document.createElement("span");
        text.textContent = task.text;

        text.onclick = function () {
            task.completed = !task.completed;
            saveTasks();
        };

        const edit = document.createElement("button");
        edit.textContent = "Edit";

        edit.onclick = function () {
            const value = prompt("Edit task", task.text);

            if (value) {
                task.text = value;
                saveTasks();
            }
        };

        const del = document.createElement("button");
        del.textContent = "Delete";

        del.onclick = function () {
            tasks = tasks.filter(t => t !== task);
            saveTasks();
        };

        li.appendChild(text);
        li.appendChild(edit);
        li.appendChild(del);

        taskList.appendChild(li);
    });
}

addBtn.onclick = function () {

    if (input.value.trim() === "") {
        return;
    }

    tasks.push({
        text: input.value.trim(),
        completed: false
    });

    input.value = "";

    saveTasks();
};

document.querySelectorAll("[data-filter]").forEach(button => {

    button.onclick = function () {
        currentFilter = button.dataset.filter;
        renderTasks();
    };

});

renderTasks();
