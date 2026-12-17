import { useState } from "react";
import { Link } from "react-router-dom";

export default function Tasks({ tasks, completedOnly = false }) {
  const [priority, setPriority] = useState("All");
  const [category, setCategory] = useState("All");

  const visible = tasks.filter(
    (t) =>
      (!completedOnly || t.status === "Closed") &&
      (priority === "All" || t.priority === priority) &&
      (category === "All" || t.category === category)
  );

  return (
    <>
      <h1>{completedOnly ? "Completed Tasks" : "Tasks"}</h1>
      <label>Priority <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>All</option><option>High</option><option>Medium</option><option>Low</option>
      </select></label>{" "}
      <label>Category <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>All</option><option>Academic</option><option>Personal</option>
      </select></label>
      {visible.length === 0 && <p>No tasks to show.</p>}
      {visible.map((t) => (
        <article key={t.id}>
          <h2><Link to={`/tasks/${t.id}`}>{t.header}</Link></h2>
          <p>{t.priority} priority, {t.category}, {t.status}. Due: {t.dueDate}</p>
        </article>
      ))}
    </>
  );
}
