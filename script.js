document.addEventListener("DOMContentLoaded", loadTasks);

const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

addTaskButton.addEventListener("click", addTask);

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return alert("Please enter a task");

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete">X</button>
    `;

    li.addEventListener("click", function(e) {
        if (e.target.tagName === "SPAN") {
            li.classList.toggle("completed");
            saveTasks();
        }
    });

    li.querySelector(".delete").addEventListener("click", function() {
        li.remove();
        saveTasks();
    });

    taskList.appendChild(li);
    taskInput.value = "";
    saveTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks() {
    taskList.innerHTML = localStorage.getItem("tasks") || "";
    taskList.querySelectorAll("li").forEach(li => {
        li.addEventListener("click", function(e) {
            if (e.target.tagName === "SPAN") {
                li.classList.toggle("completed");
                saveTasks();
            }
        });
        li.querySelector(".delete").addEventListener("click", function() {
            li.remove();
            saveTasks();
        });
    });
}
