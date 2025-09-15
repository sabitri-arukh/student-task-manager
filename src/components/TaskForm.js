import { useState } from "react";
import { useTasks } from "../context/TasksContext";
const initial = { title: "", description: "", category: "Study", dueDate: "" };

function TaskForm() {
  const [form, setForm] = useState(initial);
  const { addTask, CATEGORIES } = useTasks();

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addTask(form);
    setForm(initial);
  };

  return (
    <form onSubmit={onSubmit} className="card card-body">
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label className="form-label">Title *</label>
          <input
            placeholder="e.g., Finish notes for Chapter 3"
            className="form-control"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="col-12">
          <label className="form-label">Description</label>
          <textarea
            rows="2"
            className="form-control"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label">Due Date</label>
          <input
            type="date"
            className="form-control"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />
        </div>
        <div className="col-12 col-md-6 d-flex align-items-end justify-content-end">
          <button className="btn btn-primary" type="submit">
            Add Task
          </button>
        </div>
      </div>
    </form>
  );
}

export default TaskForm;
