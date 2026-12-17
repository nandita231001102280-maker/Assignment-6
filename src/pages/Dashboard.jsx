export default function Dashboard({ tasks }) {
  const count = (status) => tasks.filter((t) => t.status === status).length;

  return (
    <>
      <h1>Dashboard</h1>
      <p>Total tasks: {tasks.length}</p>
      <p>Raised: {count("Raised")}</p>
      <p>Pending: {count("Pending")}</p>
      <p>Closed: {count("Closed")}</p>
      <p>Log in to view and manage tasks.</p>
    </>
  );
}
