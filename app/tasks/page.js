"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// Temporary in-memory tasks (replace with DB later)
let tasksData = [
  { id: 1, title: "First Task" },
  { id: 2, title: "Second Task" },
];

// Task item component
function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(task.title);

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        marginBottom: "10px",
        background: "linear-gradient(135deg, #000000, #1F2B1F, #FF8C42)",
        padding: "10px",
        borderRadius: "12px",
        color: "white",
        alignItems: "center",
      }}
    >
      {editing ? (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          style={{
            padding: "6px",
            flex: 1,
            borderRadius: "6px",
            border: "1px solid #FF8C42",
            background: "#1F2B1F",
            color: "white",
          }}
        />
      ) : (
        <span style={{ flex: 1, fontFamily: "'Roboto Mono', monospace" }}>
          {task.title}
        </span>
      )}

      {editing ? (
        <button
          onClick={() => {
            onUpdate(task.id, value);
            setEditing(false);
          }}
          style={{
            background: "linear-gradient(90deg, #000000, #FF8C42)",
            color: "white",
            padding: "4px 10px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Save
        </button>
      ) : (
        <button
          onClick={() => setEditing(true)}
          style={{
            background: "linear-gradient(90deg, #1F2B1F, #FF8C42)",
            color: "white",
            padding: "4px 10px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Edit
        </button>
      )}

      <button
        onClick={() => onDelete(task.id)}
        style={{
          background: "linear-gradient(90deg, #FF3D00, #FF8C42)",
          color: "white",
          padding: "4px 10px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Delete
      </button>
    </div>
  );
}

// Main Tasks page
export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    setTasks(tasksData);
  }, []);

  const createTask = (e) => {
    e.preventDefault();
    if (!newTask) return;
    const newItem = { id: Date.now(), title: newTask };
    tasksData.push(newItem);
    setTasks([...tasksData]);
    setNewTask("");
  };

  const updateTask = (id, title) => {
    tasksData = tasksData.map((t) => (t.id === id ? { ...t, title } : t));
    setTasks([...tasksData]);
  };

  const deleteTask = (id) => {
    tasksData = tasksData.filter((t) => t.id !== id);
    setTasks([...tasksData]);
  };

  return (
    <>
      {/* Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Roboto+Mono:wght@400;500&display=swap"
        rel="stylesheet"
      />

      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg shadow"
        style={{
          background: "linear-gradient(90deg, #000000, #1F2B1F, #755745ff)",
        }}
      >
        <div className="container">
          <Link
            href="/"
            className="navbar-brand text-white fw-bold fs-4"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            Dodeep
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <Link
                  href="/"
                  className="nav-link text-white"
                  style={{ fontFamily: "'Roboto Mono', monospace" }}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/login"
                  className="nav-link text-white"
                  style={{ fontFamily: "'Roboto Mono', monospace" }}
                >
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/register"
                  className="nav-link text-white"
                  style={{ fontFamily: "'Roboto Mono', monospace" }}
                >
                  Register
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/contact"
                  className="nav-link text-white"
                  style={{ fontFamily: "'Roboto Mono', monospace" }}
                >
                  Contact
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/tasks"
                  className="nav-link text-white active"
                  style={{ fontFamily: "'Roboto Mono', monospace" }}
                >
                  Tasks
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Tasks CRUD Section */}
      <div className="container my-5">
        <h1
          className="mb-4 text-center"
          style={{ color: "black", fontFamily: "'Orbitron', sans-serif" }}
        >
          Tasks CRUD
        </h1>

        {/* Create Task */}
        <form
          onSubmit={createTask}
          style={{ display: "flex", gap: "10px", marginBottom: "20px" }}
        >
          <input
            type="text"
            placeholder="New Task"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            required
            style={{
              flex: 1,
              padding: "8px",
              borderRadius: "8px",
              border: "1px solid #FF8C42",
              background: "#1F2B1F",
              color: "white",
            }}
          />
          <button
            type="submit"
            style={{
              background: "linear-gradient(90deg, #000000, #FF8C42)",
              color: "white",
              padding: "8px 16px",
              borderRadius: "8px",
              border: "none",
            }}
          >
            Add
          </button>
        </form>

        {/* Task List */}
        {tasks.length === 0 && <p style={{ color: "black" }}>No tasks yet.</p>}
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onUpdate={updateTask}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </>
  );
}







     






