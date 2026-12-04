import { getTasks } from "./sd2.js";
import { render } from "./sd3.js";

let tasks = [];
let loading = true;

let form = document.getElementById("form");
let input = document.getElementById("input");
let error = document.getElementById("error");
let status = document.getElementById("status");

function update() {
    render(tasks, complete, remove);
}

async function load() {
    status.textContent = "Loading...";

    try {
        tasks = await getTasks();
        console.log(tasks);
        update();
    } catch {
        status.textContent = "Unable to load tasks";
    }

    loading = false;
}

form.onsubmit = function(e) {
    e.preventDefault();

    if (loading) return;

    if (input.value.trim() === "") {
        error.textContent = "Enter a task first!";
        return;
    }

    tasks.push({
        id: Date.now(),
        title: input.value.trim(),
        completed: false
    });

    input.value = "";
    error.textContent = "";
    update();
};

function complete(id) {
    let task = tasks.find(t => t.id === id);
    task.completed = !task.completed;
    update();
}

function remove(id) {
    tasks = tasks.filter(t => t.id !== id);
    update();
}

load();
