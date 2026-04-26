let tasks = [];

function addTask() {
    let text = document.getElementById("taskInput").value;
    let priority = document.getElementById("priority").value;
    let date = document.getElementById("date").value;

    if (text === "") {
        alert("Enter task!");
        return;
    }

    tasks.push({ text, priority, date, done: false });
    document.getElementById("taskInput").value = "";

    displayTasks();
}

function displayTasks(filter = "all") {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let total = tasks.length;
    let completed = 0;

    tasks.forEach((t, index) => {
        if (t.done) completed++;

        if (filter === "pending" && t.done) return;
        if (filter === "completed" && !t.done) return;

        let li = document.createElement("li");
        li.innerHTML = `${t.text} [${t.priority}] (${t.date})`;

        li.onclick = () => {
            t.done = !t.done;
            displayTasks(filter);
        };

        if (t.done) li.classList.add("completed");

        list.appendChild(li);
    });

    // Update stats
    document.getElementById("total").innerText = total + " Total";
    document.getElementById("completed").innerText = completed + " Completed";
    document.getElementById("pending").innerText = (total - completed) + " Pending";

    // Progress bar
    let percent = total === 0 ? 0 : (completed / total) * 100;
    document.getElementById("progress").style.width = percent + "%";
}

function filterTasks(type) {
    displayTasks(type);
}