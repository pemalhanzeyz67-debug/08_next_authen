"use client";

import { useState } from "react";

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(task.title);

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
      {editing ? (
        <input value={value} onChange={(e) => setValue(e.target.value)} style={{ padding: "6px" }} />
      ) : (
        <span>{task.title}</span>
      )}

      {editing ? (
        <button onClick={() => { onUpdate(task.id, value); setEditing(false); }}>Save</button>
      ) : (
        <button onClick={() => setEditing(true)}>Edit</button>
      )}

      <button onClick={() => onDelete(task.id)} style={{ color: "red" }}>Delete</button>
    </div>
  );
}
