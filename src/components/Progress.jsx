function Progress({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const percent =
    total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="card progress">
      <h2>Progress</h2>
      <p>{completed} of {total} tasks completed</p>
      <h3>{percent}%</h3>

      <div className="stats">
        <div>Total: {total}</div>
        <div>Completed: {completed}</div>
        <div>Pending: {pending}</div>
      </div>
    </div>
  );
}

export default Progress;