import { useState } from "react";

const empty = { header: "", description: "", priority: "Medium", category: "Academic", dueDate: "", status: "Raised" };

export default function TaskForm({ task = empty, label, onSave }) {
  const [form, setForm] = useState(task);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const select = (name, options) => (
    <label>{name[0].toUpperCase() + name.slice(1)}
      <select name={name} value={form[name]} onChange={change}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(form); }}>
      <label>Task header<input name="header" value={form.header} onChange={change} required /></label>
      <label>Description<textarea name="description" value={form.description} onChange={change} required /></label>
      {select("priority", ["High", "Medium", "Low"])}
      {select("category", ["Academic", "Personal"])}
      <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change} required /></label>
      {select("status", ["Raised", "Pending", "Closed"])}
      <button>{label}</button>
    </form>
  );
}
