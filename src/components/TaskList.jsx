import TaskItem from "./TaskItem";

function TaskList({ tasks, toggleTask, remove }) {
  return (
    <div className="card">
      <h2>Your Tasks</h2>

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          remove={remove}
        />
      ))}
    </div>
  );
}

export default TaskList;