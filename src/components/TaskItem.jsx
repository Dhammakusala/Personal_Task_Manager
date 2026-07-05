function TaskItem({ task, toggleTask, remove }) {
  return (
    <div className="task">
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />

        <span className={task.completed ? "done" : ""}>
          {task.title}
        </span>
      </div>

      <div>
        <button onClick={() => toggleTask(task.id)}>
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button onClick={() => remove(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;