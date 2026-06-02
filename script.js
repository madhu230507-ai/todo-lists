function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleTask(this)">${taskText}</span>
        <div>
            <button onclick="editTask(this)">Edit</button>
            <button onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);

    saveTasks();

    taskInput.value = "";
}

function deleteTask(button) {
    button.parentElement.parentElement.remove();
    saveTasks();
}

function editTask(button) {
    let span = button.parentElement.previousElementSibling;
    let newTask = prompt("Edit Task", span.innerText);

    if (newTask !== null && newTask !== "") {
        span.innerText = newTask;
        saveTasks();
    }
}

function toggleTask(span) {
    if (span.style.textDecoration === "line-through") {
        span.style.textDecoration = "none";
        span.style.color = "black";
    } else {
        span.style.textDecoration = "line-through";
        span.style.color = "gray";
    }

    saveTasks();
}
function saveTasks() {
    localStorage.setItem(
        "tasks",
        document.getElementById("taskList").innerHTML
    );
}

window.onload = function () {
    document.getElementById("taskList").innerHTML =
        localStorage.getItem("tasks") || "";
};