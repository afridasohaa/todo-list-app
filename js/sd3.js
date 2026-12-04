export function render(tasks, complete, remove) {
    let list = document.getElementById("list");
    list.innerHTML = "";

    let count = 0;

    for (let task of tasks) {
        let li = document.createElement("li");
        let check = document.createElement("input");
        let title = document.createElement("span");
        let button = document.createElement("button");

        check.type = "checkbox";
        check.checked = task.completed;
        title.textContent = task.title;
        button.textContent = "Delete";

        if (task.completed) {
            li.className = "done";
            count++;
        }

        check.onchange = () => complete(task.id);
        button.onclick = () => remove(task.id);

        li.append(check, title, button);
        list.append(li);
    }

    document.getElementById("count").textContent =
        count + " of " + tasks.length + " completed";

    document.getElementById("status").textContent =
        tasks.length === 0 ? "No tasks available" : "";
}
