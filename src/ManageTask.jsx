import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Button from "./components/Button";
import Input from "./components/Input";
import { getTasks, updateTask, deleteTask } from "./api";

function ManageTask() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleDelete = async id => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (err) { console.error(err); }
  };

  const handleStatusChange = async (taskId, status) => {
    try {
      const task = tasks.find(t => t.id === taskId);
      await updateTask(taskId, { ...task, status });
      fetchTasks();
    } catch (err) { console.error(err); }
  };

  const filteredTasks = tasks.filter(t => {
    const matchStatus = filter === "all" || t.status === filter;
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const statusLabel = s => s === "todo" ? "Pending" : s === "progress" ? "In Progress" : "Done";
  const statusColor = s => s === "todo" ? "#f39c12" : s === "progress" ? "#3498db" : "#2ecc71";

  return (
    <>
      <Header />
      <main className="main-content">
        <h2>Manage Tasks</h2>

        <div style={{ display: "grid", gap: 10, maxWidth: 400, marginBottom: 20 }}>
          <Input label="Search by title" placeholder="Type task name..." value={search} onChange={e => setSearch(e.target.value)} />
          <label>Filter by status</label>
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="todo">Todo</option>
            <option value="progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div style={{ display: "grid", gap: 15 }}>
          {filteredTasks.length === 0 && <p>No tasks found.</p>}

          {filteredTasks.map(task => (
            <div key={task.id} style={{ border: "1px solid #ccc", padding: 20, borderRadius: 8, background: "#fff" }}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <p>Status: <span style={{ padding: "4px 10px", borderRadius: 12, fontSize: 13, fontWeight: "bold", background: statusColor(task.status), color: "#fff" }}>{statusLabel(task.status)}</span></p>
              <p>Due: {task.dueDate || "N/A"}</p>
              <div style={{ margin: "10px 0" }}>
                <label>Change Status</label>
                <select value={task.status} onChange={e => handleStatusChange(task.id, e.target.value)}>
                  <option value="todo">Todo</option>
                  <option value="progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <Button variant="danger" onClick={() => handleDelete(task.id)}>Delete</Button>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default ManageTask