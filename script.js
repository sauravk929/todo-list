const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const searchBox = document.getElementById("searchBox");
const progressBar = document.getElementById("progressBar");
const toggleTheme = document.getElementById("toggleTheme");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateProgress() {

    let completed = tasks.filter(t => t.completed).length;
    let percent = tasks.length ? (completed / tasks.length) * 100 : 0;

    progressBar.style.width = percent + "%";

}

function renderTasks(filter = "") {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        if (!task.text.toLowerCase().includes(filter.toLowerCase()))
            return;

        const li = document.createElement("li");

        if (task.completed)
            li.classList.add("completed");

        li.innerHTML = `

<span class="taskText">${task.text}</span>

<div class="task-buttons">
<button class="edit">✏️</button>
<button class="delete">❌</button>
</div>

`;

        li.querySelector(".taskText").onclick = () => {

            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks(searchBox.value);

        };

        li.querySelector(".delete").onclick = () => {

            tasks.splice(index, 1);
            saveTasks();
            renderTasks(searchBox.value);

        };

        li.querySelector(".edit").onclick = () => {

            let newText = prompt("Edit task", task.text);

            if (newText && newText.trim() !== "") {
                tasks[index].text = newText;
                saveTasks();
                renderTasks(searchBox.value);
            }

        };

        taskList.appendChild(li);

    });

    updateProgress();

}

function addTask() {

    let text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks(searchBox.value);

}

addBtn.onclick = addTask;

taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addTask();
});

searchBox.oninput = () => {

    renderTasks(searchBox.value);

};

toggleTheme.onclick = () => {

    document.body.classList.toggle("dark");

};

renderTasks();