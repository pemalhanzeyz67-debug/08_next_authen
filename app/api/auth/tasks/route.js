import { v4 as uuidv4 } from "uuid";

let tasks = []; // in-memory tasks

export async function GET() {
  return new Response(JSON.stringify(tasks), { status: 200 });
}

export async function POST(req) {
  const { title } = await req.json();
  if (!title) return new Response(JSON.stringify({ message: "Title required" }), { status: 400 });

  const newTask = { id: uuidv4(), title };
  tasks.push(newTask);
  return new Response(JSON.stringify(newTask), { status: 201 });
}

export async function PUT(req) {
  const { id, title } = await req.json();
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return new Response(JSON.stringify({ message: "Task not found" }), { status: 404 });

  tasks[index].title = title;
  return new Response(JSON.stringify(tasks[index]), { status: 200 });
}

export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  tasks = tasks.filter(t => t.id !== id);
  return new Response(JSON.stringify({ message: "Deleted" }), { status: 200 });
}
