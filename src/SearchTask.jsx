import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Input from "./components/Input";
import Button from "./components/Button";
import { getTasks } from "./api";

function SearchTask() {
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [results, setResults] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleSearch = () => {
    const filtered = tasks.filter(t => 
      t.title.toLowerCase().includes(query.toLowerCase()) &&
      (status === "all" || t.status === status)
    );
    setResults(filtered);
  };

  const handleClear = () => {
    setQuery("");
    setStatus("all");
    setResults([]);
  };

  return (
    <>
      <Header />
      <main className="main-content">
        <h2>Search Tasks</h2>
        <div style={{ display: "grid", gap: 10, maxWidth: 400, marginBottom: 20 }}>
          <Input label="Search by title" placeholder="Type task name..." value={query} onChange={e => setQuery(e.target.value)} />
          <label>Filter by status</label>
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option value="all">All</option>
            <option value="todo">Todo</option>
            <option value="progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <div style={{ display: "flex", gap: 10 }}>
            <Button onClick={handleSearch}>Search</Button>
            <Button variant="secondary" onClick={handleClear}>Clear</Button>
          </div>
        </div>

        <div>
          {results.length === 0 ? <p>No tasks found.</p> : results.map(task => (
            <div key={task.id} style={{ border: "1px solid #ccc", padding: 15, marginBottom: 10, borderRadius: 6, background: "#fff" }}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <p>Status: {task.status}</p>
              <p>Due: {task.dueDate || "N/A"}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default SearchTask