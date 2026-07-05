import { useEffect, useState } from "react";
import Header from "./components/Header";
import AddTask from "./components/AddTask";
import SearchAndFilter from "./components/SearchAndFilter";
import Progress from "./components/Progress";
import TaskList from "./components/TaskList";
import "./styles/App.css";
import { uid } from "./utils/api";


function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // Load tasks from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  const addTask = (title) => {
    if (title.trim() === "") return;

    setTasks([
      { id: uid(), title: title.trim(), completed: false },
      ...tasks,
    ]);
  };

  // Complete task
  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Filter tasks
  const filtered = tasks.filter((t) => {
    const matchSearch = t.title
      .toLowerCase()
      .includes(search.toLowerCase());

    if (filter === "completed")
      return t.completed && matchSearch;

    if (filter === "pending")
      return !t.completed && matchSearch;

    return matchSearch;
  });

  return (
    <div className="app">
      <Header />

      <div className="container">
        <AddTask addTask={addTask} />

        <SearchAndFilter
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
        />

        <Progress tasks={tasks} />

        <TaskList
          tasks={filtered}
          toggleTask={toggleTask}
          remove={deleteTask}
        />
      </div>
    </div>
  );
}

export default App;