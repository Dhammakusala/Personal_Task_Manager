import { useState } from "react";

function AddTask({ addTask }) {
  const [title, setTitle] = useState("");

  const submit = (e) => {
    e.preventDefault();
    addTask(title);
    setTitle("");
  };

  return (
    <form className="card" onSubmit={submit}>
      <h2>Add New Task</h2>

      <div className="row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task..."
        />

        <button>Add Task</button>
      </div>
    </form>
  );
}

export default AddTask;