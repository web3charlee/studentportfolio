// Academic Planner — add, complete, and delete tasks.
// Demonstrates: arrays, functions, event handling, and DOM manipulation.

(function () {
  "use strict";

  /** @type {{id: number, text: string, priority: string, done: boolean}[]} */
  var tasks = [
    { id: 1, text: "Read Chapter 4 — Responsive Layouts", priority: "medium", done: true },
    { id: 2, text: "Submit COS 106 term project", priority: "high", done: false },
    { id: 3, text: "Review JavaScript event handling notes", priority: "low", done: false },
  ];

  var nextId = 4;

  var form = document.getElementById("task-form");
  var input = document.getElementById("task-input");
  var prioritySelect = document.getElementById("task-priority");
  var list = document.getElementById("task-list");
  var emptyState = document.getElementById("empty-state");
  var statTotal = document.getElementById("stat-total");
  var statDone = document.getElementById("stat-done");
  var statRemaining = document.getElementById("stat-remaining");

  function addTask(text, priority) {
    var trimmed = text.trim();
    if (trimmed === "") return;

    tasks.push({
      id: nextId++,
      text: trimmed,
      priority: priority || "medium",
      done: false,
    });

    render();
  }

  function toggleTask(id) {
    tasks = tasks.map(function (task) {
      if (task.id === id) {
        return Object.assign({}, task, { done: !task.done });
      }
      return task;
    });
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter(function (task) {
      return task.id !== id;
    });
    render();
  }

  function priorityLabel(priority) {
    if (priority === "high") return "HIGH";
    if (priority === "low") return "LOW";
    return "MED";
  }

  function createTaskElement(task) {
    var li = document.createElement("li");
    li.className = "task-item" + (task.done ? " done" : "");
    li.dataset.id = String(task.id);

    var checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "task-check";
    checkBtn.setAttribute(
      "aria-label",
      task.done ? "Mark task as not completed" : "Mark task as completed"
    );
    checkBtn.textContent = task.done ? "✓" : "";
    checkBtn.addEventListener("click", function () {
      toggleTask(task.id);
    });

    var span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    var due = document.createElement("span");
    due.className = "task-due";
    due.textContent = priorityLabel(task.priority);

    var deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "task-delete";
    deleteBtn.setAttribute("aria-label", "Delete task: " + task.text);
    deleteBtn.textContent = "×";
    deleteBtn.addEventListener("click", function () {
      deleteTask(task.id);
    });

    li.appendChild(checkBtn);
    li.appendChild(span);
    li.appendChild(due);
    li.appendChild(deleteBtn);

    return li;
  }

  function render() {
    list.innerHTML = "";

    tasks.forEach(function (task) {
      list.appendChild(createTaskElement(task));
    });

    emptyState.style.display = tasks.length === 0 ? "block" : "none";

    var doneCount = tasks.filter(function (t) {
      return t.done;
    }).length;

    statTotal.textContent = String(tasks.length);
    statDone.textContent = String(doneCount);
    statRemaining.textContent = String(tasks.length - doneCount);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    addTask(input.value, prioritySelect.value);
    input.value = "";
    input.focus();
  });

  render();
})();
