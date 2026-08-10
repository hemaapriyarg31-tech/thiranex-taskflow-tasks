```javascript
"use strict";

/*
=========================================================
TASKFLOW
THIRANEX TASK 3
JAVASCRIPT LOGIC & STATE MANAGEMENT
=========================================================
*/


/* =====================================================
   1. APPLICATION STATE
===================================================== */

let tasks = [];

let currentFilter = "all";

const STORAGE_KEY = "thiranex-taskflow-tasks";


/* =====================================================
   2. DOM ELEMENTS
===================================================== */

const todoForm =
    document.getElementById("todo-form");

const taskInput =
    document.getElementById("task-input");

const taskList =
    document.getElementById("task-list");

const emptyMessage =
    document.getElementById("empty-message");

const filterButtons =
    document.querySelectorAll(".filter-button");

const totalCount =
    document.getElementById("total-count");

const activeCount =
    document.getElementById("active-count");

const completedCount =
    document.getElementById("completed-count");

const remainingCount =
    document.getElementById("remaining-count");

const clearCompletedButton =
    document.getElementById("clear-completed");


/* =====================================================
   3. LOAD DATA FROM LOCAL STORAGE
===================================================== */

function loadTasks() {

    const savedTasks =
        localStorage.getItem(STORAGE_KEY);

    if (!savedTasks) {

        tasks = [];

        return;
    }

    try {

        const parsedTasks =
            JSON.parse(savedTasks);

        if (Array.isArray(parsedTasks)) {

            tasks = parsedTasks;

        } else {

            tasks = [];
        }

    } catch (error) {

        console.error(
            "Unable to load saved tasks:",
            error
        );

        tasks = [];
    }
}


/* =====================================================
   4. SAVE DATA TO LOCAL STORAGE
===================================================== */

function saveTasks() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
    );
}


/* =====================================================
   5. GENERATE UNIQUE ID
===================================================== */

function generateId() {

    return Date.now().toString() +
        Math.random()
            .toString(16)
            .slice(2);
}


/* =====================================================
   6. CREATE TASK
===================================================== */

function addTask(text) {

    const cleanText =
        text.trim();

    if (!cleanText) {
        return;
    }

    const newTask = {

        id: generateId(),

        text: cleanText,

        completed: false,

        createdAt:
            new Date().toISOString()
    };

    tasks.unshift(newTask);

    saveTasks();

    renderTasks();
}


/* =====================================================
   7. GET FILTERED TASKS
===================================================== */

function getFilteredTasks() {

    switch (currentFilter) {

        case "active":

            return tasks.filter(
                task => !task.completed
            );


        case "completed":

            return tasks.filter(
                task => task.completed
            );


        default:

            return tasks;
    }
}


/* =====================================================
   8. RENDER TASKS
===================================================== */

function renderTasks() {

    const filteredTasks =
        getFilteredTasks();

    taskList.innerHTML = "";

    filteredTasks.forEach(task => {

        const taskItem =
            createTaskElement(task);

        taskList.appendChild(taskItem);
    });

    updateEmptyMessage(filteredTasks);

    updateStatistics();
}


/* =====================================================
   9. CREATE DYNAMIC DOM ELEMENT
===================================================== */

function createTaskElement(task) {

    const li =
        document.createElement("li");

    li.className = "task-item";

    li.dataset.id = task.id;

    if (task.completed) {

        li.classList.add("completed");
    }


    /* Checkbox */

    const checkbox =
        document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.className =
        "task-checkbox";

    checkbox.checked =
        task.completed;

    checkbox.setAttribute(
        "aria-label",
        `Mark "${task.text}" as ${
            task.completed
                ? "active"
                : "completed"
        }`
    );


    /* Task text */

    const taskText =
        document.createElement("span");

    taskText.className =
        "task-text";

    taskText.textContent =
        task.text;


    /* Action container */

    const actions =
        document.createElement("div");

    actions.className =
        "task-actions";


    /* Edit button */

    const editButton =
        document.createElement("button");

    editButton.type = "button";

    editButton.className =
        "task-action edit-button";

    editButton.dataset.action =
        "edit";

    editButton.setAttribute(
        "aria-label",
        `Edit task: ${task.text}`
    );

    editButton.textContent = "✏️";


    /* Delete button */

    const deleteButton =
        document.createElement("button");

    deleteButton.type = "button";

    deleteButton.className =
        "task-action delete-button";

    deleteButton.dataset.action =
        "delete";

    deleteButton.setAttribute(
        "aria-label",
        `Delete task: ${task.text}`
    );

    deleteButton.textContent = "🗑️";


    actions.appendChild(editButton);

    actions.appendChild(deleteButton);


    li.appendChild(checkbox);

    li.appendChild(taskText);

    li.appendChild(actions);


    return li;
}


/* =====================================================
   10. UPDATE EMPTY MESSAGE
===================================================== */

function updateEmptyMessage(filteredTasks) {

    if (filteredTasks.length === 0) {

        emptyMessage.classList.remove("hidden");

        if (currentFilter === "all") {

            emptyMessage.textContent =
                "No tasks yet. Add your first task!";

        } else if (currentFilter === "active") {

            emptyMessage.textContent =
                "No active tasks.";

        } else {

            emptyMessage.textContent =
                "No completed tasks.";
        }

    } else {

        emptyMessage.classList.add("hidden");
    }
}


/* =====================================================
   11. UPDATE STATISTICS
===================================================== */

function updateStatistics() {

    const total =
        tasks.length;

    const completed =
        tasks.filter(
            task => task.completed
        ).length;

    const active =
        total - completed;


    totalCount.textContent =
        total;

    activeCount.textContent =
        active;

    completedCount.textContent =
        completed;

    remainingCount.textContent =
        `${active} ${
            active === 1
                ? "task"
                : "tasks"
        } remaining`;
}


/* =====================================================
   12. TOGGLE TASK COMPLETION
===================================================== */

function toggleTask(taskId) {

    const task =
        tasks.find(
            task => task.id === taskId
        );

    if (!task) {
        return;
    }

    task.completed =
        !task.completed;

    saveTasks();

    renderTasks();
}


/* =====================================================
   13. DELETE TASK
===================================================== */

function deleteTask(taskId) {

    tasks =
        tasks.filter(
            task => task.id !== taskId
        );

    saveTasks();

    renderTasks();
}


/* =====================================================
   14. UPDATE TASK
===================================================== */

function updateTask(taskId, newText) {

    const cleanText =
        newText.trim();

    if (!cleanText) {

        renderTasks();

        return;
    }

    const task =
        tasks.find(
            task => task.id === taskId
        );

    if (!task) {
        return;
    }

    task.text =
        cleanText;

    saveTasks();

    renderTasks();
}


/* =====================================================
   15. START EDIT MODE
===================================================== */

function startEditing(taskItem, task) {

    const textElement =
        taskItem.querySelector(".task-text");

    const editInput =
        document.createElement("input");

    editInput.type = "text";

    editInput.className =
        "edit-input";

    editInput.value =
        task.text;

    editInput.maxLength = 150;

    editInput.setAttribute(
        "aria-label",
        `Edit task: ${task.text}`
    );


    textElement.replaceWith(
        editInput
    );


    editInput.focus();

    editInput.select();


    function finishEditing() {

        updateTask(
            task.id,
            editInput.value
        );
    }


    editInput.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {

                finishEditing();
            }

            if (event.key === "Escape") {

                renderTasks();
            }
        }
    );


    editInput.addEventListener(
        "blur",
        finishEditing
    );
}


/* =====================================================
   16. EVENT DELEGATION
===================================================== */

taskList.addEventListener(
    "click",
    function (event) {

        const taskItem =
            event.target.closest(".task-item");

        if (!taskItem) {
            return;
        }

        const taskId =
            taskItem.dataset.id;

        const actionButton =
            event.target.closest(
                "[data-action]"
            );


        if (!actionButton) {
            return;
        }

        const action =
            actionButton.dataset.action;


        const task =
            tasks.find(
                task => task.id === taskId
            );

        if (!task) {
            return;
        }


        if (action === "delete") {

            deleteTask(taskId);

        }


        if (action === "edit") {

            startEditing(
                taskItem,
                task
            );
        }

    }
);


/* =====================================================
   17. CHECKBOX EVENT DELEGATION
===================================================== */

taskList.addEventListener(
    "change",
    function (event) {

        if (
            !event.target.classList.contains(
                "task-checkbox"
            )
        ) {
            return;
        }

        const taskItem =
            event.target.closest(
                ".task-item"
            );

        if (!taskItem) {
            return;
        }

        const taskId =
            taskItem.dataset.id;

        toggleTask(taskId);
    }
);


/* =====================================================
   18. ADD TASK FORM
===================================================== */

todoForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        addTask(taskInput.value);

        taskInput.value = "";

        taskInput.focus();
    }
);


/* =====================================================
   19. FILTER TASKS
===================================================== */

filterButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            function () {

                currentFilter =
                    button.dataset.filter;


                filterButtons.forEach(
                    filterButton => {

                        const isActive =
                            filterButton === button;

                        filterButton.classList.toggle(
                            "active",
                            isActive
                        );

                        filterButton.setAttribute(
                            "aria-pressed",
                            String(isActive)
                        );
                    }
                );


                renderTasks();
            }
        );
    }
);


/* =====================================================
   20. CLEAR COMPLETED
===================================================== */

clearCompletedButton.addEventListener(
    "click",
    function () {

        tasks =
            tasks.filter(
                task => !task.completed
            );

        saveTasks();

        renderTasks();
    }
);


/* =====================================================
   21. INITIALIZE APPLICATION
===================================================== */

loadTasks();

renderTasks();
```
