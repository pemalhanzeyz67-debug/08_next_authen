"use server";

let tasks = [{ id: 1, title: "First Task" }];

export async function getTasks() {
  return tasks;
}

export async function createTask(formData) {
  const title = formData.get("title");
  if (!title) return;

  tasks.push({ id: Date.now(), title });
}

export async function updateTask(id, formData) {
  const title = formData.get("title");
  tasks = tasks.map((t) => (t.id === id ? { ...t, title } : t));
}

export async function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
}
