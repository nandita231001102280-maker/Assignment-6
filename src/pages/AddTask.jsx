import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm.jsx";

export default function AddTask({ onAdd }) {
  const navigate = useNavigate();

  return (
    <>
      <h1>Add Task</h1>
      <TaskForm label="Add task" onSave={(task) => { onAdd(task); navigate("/tasks"); }} />
    </>
  );
}
