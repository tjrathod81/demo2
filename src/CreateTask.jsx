import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Input from "./components/Input";
import Button from "./components/Button";
import { createTask } from "./api";

function CreateTask() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo",
    dueDate: ""
  });

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.title.trim()) return alert("Title required");

    try {
      await createTask(form); // API call
      navigate("/manage");
    } catch (err) {
      console.error(err);
      alert("Failed to create task");
    }
  };

  return (
    <>
      <Header />
      <main className="main-content">
        <h2>Create Task</h2>
        <form style={{ display: "grid", gap: 12, maxWidth: 400 }} onSubmit={handleSubmit}>
          <Input label="Title" name="title" placeholder="Enter title" value={form.title} onChange={handleChange} />
          <Input label="Description" name="description" placeholder="Enter description" value={form.description} onChange={handleChange} />
          <Input label="Due Date" type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
          <label>Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="todo">Todo</option>
            <option value="progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <Button type="submit">Create Task</Button>
        </form>
      </main>
      <Footer />
    </>
  );
}

export default CreateTask