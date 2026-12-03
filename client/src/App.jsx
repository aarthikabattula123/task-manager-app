import { useEffect, useState } from "react";

const API = "https://task-manager-api-aub2.onrender.com/api/tasks";

const statusColors = {
  pending: "#f59e0b",
  "in-progress": "#3b82f6",
  completed: "#22c55e",
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const loadTasks = async () => {
    const res = await fetch(API);
    setTasks(await res.json());
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    setTitle("");
    loadTasks();
  };

  const updateTask = async (id, data) => {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    loadTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadTasks();
  };

  const startEdit = (task) => {
    setEditId(task._id);
    setEditTitle(task.title);
  };

  const saveEdit = async (id) => {
    if (!editTitle.trim()) return;
    await updateTask(id, { title: editTitle });
    setEditId(null);
  };

  const shownTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  const btn = {
    padding: "8px 14px",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    background: "#4f46e5",
    color: "white",
  };

  const filters = [
    ["all", "All"],
    ["pending", "Pending"],
    ["in-progress", "In Progress"],
    ["completed", "Completed"],
  ];

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "40px auto",
        padding: 24,
        fontFamily: "Arial, sans-serif",
        background: "#f9fafb",
        borderRadius: 12,
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#1f2937" }}>Task Manager</h1>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Enter a task"
          style={{
            flex: 1,
            padding: 10,
            border: "1px solid #d1d5db",
            borderRadius: 6,
          }}
        />
        <button onClick={addTask} style={btn}>
          Add
        </button>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {filters.map(([value, label]) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            style={{
              ...btn,
              padding: "6px 12px",
              background: filter === value ? "#4f46e5" : "#e5e7eb",
              color: filter === value ? "white" : "#374151",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {shownTasks.length === 0 && (
        <p style={{ textAlign: "center", color: "#6b7280" }}>No tasks here.</p>
      )}

      {shownTasks.map((task) => (
        <div
          key={task._id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: 12,
            background: "white",
            borderLeft: `5px solid ${statusColors[task.status] || "#9ca3af"}`,
            borderRadius: 6,
            marginBottom: 8,
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
          {editId === task._id ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && saveEdit(task._id)}
                autoFocus
                style={{ flex: 1, padding: 6 }}
              />
              <button
                onClick={() => saveEdit(task._id)}
                style={{ ...btn, background: "#22c55e" }}
              >
                Save
              </button>
              <button
                onClick={() => setEditId(null)}
                style={{ ...btn, background: "#6b7280" }}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <span
                style={{
                  flex: 1,
                  textDecoration:
                    task.status === "completed" ? "line-through" : "none",
                  color: task.status === "completed" ? "#9ca3af" : "#111827",
                }}
              >
                {task.title}
              </span>
              <select
                value={task.status}
                onChange={(e) => updateTask(task._id, { status: e.target.value })}
                style={{ padding: 4 }}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <button onClick={() => startEdit(task)} style={btn}>
                Edit
              </button>
              <button
                onClick={() => deleteTask(task._id)}
                style={{ ...btn, background: "#ef4444" }}
              >
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
