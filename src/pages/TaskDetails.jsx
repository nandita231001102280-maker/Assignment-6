import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TaskForm from "../components/TaskForm.jsx";

export default function TaskDetails({ tasks, onUpdate, onDelete }) {
  const { id } = useParams(); // URL parameter
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const task = tasks.find((t) => t.id === id);

  if (!task) return <h2>Task not found</h2>;

  if (editing) {
    return <TaskForm task={task} label="Save changes" onSave={(changes) => { onUpdate(id, changes); setEditing(false); }} />;
  }

  return (
    <article>
      <h1>{task.header}</h1>
      <p>{task.description}</p>
      <p>Priority: {task.priority}</p>
      <p>Category: {task.category}</p>
      <p>Raised: {task.raisedAt}</p>
      <p>Due date: {task.dueDate}</p>
      <p>Status: {task.status}</p>
      <button onClick={() => setEditing(true)}>Edit</button>{" "}
      {task.status !== "Closed" && <button onClick={() => onUpdate(id, { status: "Closed" })}>Mark complete</button>}{" "}
      <button onClick={() => { onDelete(id); navigate("/tasks"); }}>Delete</button>
    </article>
  );
}
