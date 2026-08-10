# 📝 TaskFlow - JavaScript To-Do List

An interactive **client-side To-Do List application** developed as part of the **Thiranex Web Development Internship - Task 3**.

The project demonstrates JavaScript DOM manipulation, event handling, state management, CRUD operations, task filtering, and persistent data storage using browser `localStorage`.

---

## 🎯 Task Objective

Develop an interactive To-Do List application that demonstrates:

* Create, Read, Update and Delete (CRUD) operations
* Browser-based data persistence using `localStorage`
* Task filtering
* Dynamic DOM manipulation
* Event delegation
* Client-side state management

---

## ✨ Features

### ➕ Create Tasks

Users can add new tasks using the task input form.

### 👀 Read Tasks

All saved tasks are automatically loaded from `localStorage` when the application starts.

### ✏️ Update Tasks

Users can:

* Edit task text
* Mark tasks as completed
* Mark completed tasks as active again

### 🗑️ Delete Tasks

Individual tasks can be deleted from the task list.

### 💾 Local Storage

Tasks are automatically stored in the browser using:

```javascript
localStorage.setItem(
    "thiranex-taskflow-tasks",
    JSON.stringify(tasks)
);
```

This allows tasks to remain available even after refreshing or reopening the browser.

### 🔎 Task Filtering

Users can filter tasks using:

* **All** - Display all tasks
* **Active** - Display incomplete tasks
* **Completed** - Display completed tasks

### 🖥️ Dynamic DOM Manipulation

Task elements are dynamically created using JavaScript:

```javascript
document.createElement()
```

The interface updates automatically whenever the task state changes.

### 🎯 Event Delegation

Event delegation is used to handle actions for dynamically created task elements.

```javascript
taskList.addEventListener("click", function(event) {
    // Handle task actions
});
```

This avoids attaching separate event listeners to every task button.

### 📊 Task Statistics

The application displays:

* Total tasks
* Active tasks
* Completed tasks
* Remaining tasks

### 📱 Responsive Design

The application is designed to work across:

* Mobile
* Tablet
* Desktop

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (ES6+)
* DOM Manipulation
* Browser Local Storage
* Event Delegation
* Responsive CSS
* Git
* GitHub

---

## 📂 Project Structure

```text
thiranex-javascript-todo/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── README.md
```

---

## 🔄 Application Flow

```text
User Action
     ↓
JavaScript Event Handler
     ↓
Update Application State
     ↓
Save Data to localStorage
     ↓
Render Updated DOM
     ↓
Updated Task List
```

---

## 🧠 CRUD Implementation

| Operation | JavaScript Function             |
| --------- | ------------------------------- |
| Create    | `addTask()`                     |
| Read      | `loadTasks()` / `renderTasks()` |
| Update    | `updateTask()` / `toggleTask()` |
| Delete    | `deleteTask()`                  |

---

## 💾 Data Persistence

The application uses the browser's `localStorage` API.

### Save Data

```javascript
localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(tasks)
);
```

### Retrieve Data

```javascript
const savedTasks =
    localStorage.getItem(STORAGE_KEY);
```

The stored JSON data is converted back into a JavaScript array using `JSON.parse()`.

---

## 🔍 Filtering Logic

The application maintains the current filter using:

```javascript
let currentFilter = "all";
```

Tasks are filtered according to the selected option:

```text
All
 ├── Active
 └── Completed
```

---

## ♿ Accessibility

The application includes:

* Semantic HTML
* Proper form labels
* Keyboard-accessible buttons
* Visible focus states
* ARIA labels
* Live region for task updates
* Accessible filter controls

---

## 🚀 How to Run

### 1. Clone the repository

```bash
git clone https://github.com/hemaapriyarg31-tech/thiranex-javascript-todo.git
```

### 2. Open the project

Open the project folder in **Visual Studio Code**.

### 3. Run with Live Server

Open `index.html` using the **Live Server** extension.

Or simply open `index.html` in a modern web browser.

---

## 🧪 Testing Checklist

The following functionality was tested:

* [x] Add a new task
* [x] Display tasks
* [x] Edit a task
* [x] Complete a task
* [x] Mark task as active
* [x] Delete a task
* [x] Filter All tasks
* [x] Filter Active tasks
* [x] Filter Completed tasks
* [x] Clear completed tasks
* [x] Save tasks to localStorage
* [x] Restore tasks after page refresh
* [x] Responsive layout
* [x] Keyboard accessibility

---

## 🎓 Internship Information

**Program:** Thiranex Web Development Internship

**Task:** Task 3 - JavaScript Logic & State Management

**Due Date:** 28 August 2026

**Developer:** HEMAAPRIYA R G

**Year:** 2026

---

## 📌 Expected Outcome

A fully functional, state-driven To-Do List application that demonstrates JavaScript logic, DOM manipulation, event handling, CRUD functionality, filtering, and persistent browser storage.

---

## 👩‍💻 Author

**HEMAAPRIYA R G**

Information Technology Student
Aspiring Full Stack Developer

---

## ⭐ Acknowledgement

This project was developed as part of the **Thiranex Web Development Internship** to practice JavaScript logic, state management, DOM manipulation and client-side data persistence.
