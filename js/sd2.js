export async function getTasks() {
    let response = await fetch("https://dummyjson.com/todos?limit=10");

    if (!response.ok) {
        throw new Error("Failed to load");
    }

    let data = await response.json();

    return data.todos.map(t => ({
        id: t.id,
        title: t.todo,
        completed: t.completed
    }));
}
