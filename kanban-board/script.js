const addTaskBtn = document.getElementById("addTaskBtn");
const taskModal = document.getElementById("taskModal");
const closeModal = document.getElementById("closeModal");
const saveTask = document.getElementById("saveTask");

const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskPriority = document.getElementById("taskPriority");

const todo = document.getElementById("todo");
const progress = document.getElementById("progress");
const done = document.getElementById("done");

const template = document.getElementById("taskTemplate");

let tasks = JSON.parse(localStorage.getItem("kanbanTasks")) || [];

let editId = null;

addTaskBtn.onclick = () => {
    taskModal.style.display = "flex";
};

closeModal.onclick = () => {
    closeForm();
};

window.onclick = (e) => {
    if (e.target === taskModal) {
        closeForm();
    }
};

function closeForm() {
    taskModal.style.display = "none";

    taskTitle.value = "";
    taskDescription.value = "";
    taskPriority.value = "Low";

    editId = null;
}

saveTask.onclick = () => {

    if (taskTitle.value.trim() === "") {
        alert("Enter task title");
        return;
    }

    const task = {
        id: Date.now(),
        title: taskTitle.value,
        description: taskDescription.value,
        priority: taskPriority.value,
        column: "todo"
    };

    if (editId === null) {

        tasks.push(task);

    } else {

        const index = tasks.findIndex(t => t.id === editId);

        task.column = tasks[index].column;

        tasks[index] = task;

    }

    saveTasks();

    closeForm();

};

function saveTasks() {

    localStorage.setItem(
        "kanbanTasks",
        JSON.stringify(tasks)
    );

    renderTasks();

}

function renderTasks() {

    todo.innerHTML = "";
    progress.innerHTML = "";
    done.innerHTML = "";

    tasks.forEach(task => {

        const card = template.content.cloneNode(true);

        const taskDiv = card.querySelector(".task");

        taskDiv.dataset.id = task.id;

        card.querySelector(".task-title").textContent =
            task.title;

        card.querySelector(".task-description").textContent =
            task.description;

        card.querySelector(".priority").textContent =
            task.priority;

        card.querySelector(".edit-btn").onclick = () => {

            taskTitle.value = task.title;
            taskDescription.value = task.description;
            taskPriority.value = task.priority;

            editId = task.id;

            taskModal.style.display = "flex";

        };

        card.querySelector(".delete-btn").onclick = () => {

            if (confirm("Delete this task?")) {

                tasks = tasks.filter(t => t.id !== task.id);

                saveTasks();

            }

        };

        if (task.column === "todo") {

            todo.appendChild(card);

        }

        else if (task.column === "progress") {

            progress.appendChild(card);

        }

        else {

            done.appendChild(card);

        }

    });

}

renderTasks();

let draggedTask = null;

function enableDragAndDrop() {

    const cards = document.querySelectorAll(".task");

    cards.forEach(card => {

        card.addEventListener("dragstart", () => {

            draggedTask = card;

            card.classList.add("dragging");

        });

        card.addEventListener("dragend", () => {

            card.classList.remove("dragging");

        });

    });

    const columns = document.querySelectorAll(".task-list");

    columns.forEach(column => {

        column.addEventListener("dragover", (e) => {

            e.preventDefault();

            column.classList.add("drag-over");

        });

        column.addEventListener("dragleave", () => {

            column.classList.remove("drag-over");

        });

        column.addEventListener("drop", () => {

            column.classList.remove("drag-over");

            if (!draggedTask) return;

            column.appendChild(draggedTask);

            const id = Number(draggedTask.dataset.id);

            const task = tasks.find(t => t.id === id);

            task.column = column.id;

            localStorage.setItem(
                "kanbanTasks",
                JSON.stringify(tasks)
            );

        });

    });

}

const oldRenderTasks = renderTasks;

renderTasks = function () {

    oldRenderTasks();

    enableDragAndDrop();

};

renderTasks();