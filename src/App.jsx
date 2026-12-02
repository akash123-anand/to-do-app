import { useEffect, useState } from "react";
import "./App.css";
import Activity from "./act";

function Footer() {
  return (
    <footer>
      <h3>One task at a time.</h3>
      <p>Plan your day, stay focused, and celebrate your progress.</p>
    </footer>
  );
}

function Content() {
  return (
    <div className="content">
      <h1>To-Do App</h1>
      <p>Take notes and manage your tasks!</p>
    </div>
  );
}

function App() {
  const defaultTasks = [
    { id: 1, name: "Task 1", description: "First task", task: "Learn React", completed: false },
    { id: 2, name: "Task 2", description: "Second task", task: "Learn JavaScript", completed: false },
    { id: 3, name: "Task 3", description: "Third task", task: "Learn CSS", completed: false },
  ];
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("todo-tasks");
    return savedTasks ? JSON.parse(savedTasks) : defaultTasks;
  });
  const [taskName, setTaskName] = useState("");
  const [reminder, setReminder] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todo-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(event) {
    event.preventDefault();
    const title = taskName.trim();

    if (!title) return;

    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: Date.now(),
        name: `Task ${currentTasks.length + 1}`,
        description: "New task",
        task: title,
        reminder,
        completed: false,
      },
    ]);
    setTaskName("");
    setReminder("");
  }

  function editTask(id, title) {
    const editedTitle = title.trim();
    if (!editedTitle) return;

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, task: editedTitle } : task,
      ),
    );
  }

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  function clearCompleted() {
    setTasks((currentTasks) => currentTasks.filter((task) => !task.completed));
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });
  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="app-shell">
      <Content />
      <form className="task-form" onSubmit={addTask}>
        <input
          className="task-input"
          type="text"
          placeholder="Add a new task"
          value={taskName}
          onChange={(event) => setTaskName(event.target.value)}
        />
        <label className="reminder-field">
          <span>Reminder (optional)</span>
          <input
            type="datetime-local"
            value={reminder}
            onChange={(event) => setReminder(event.target.value)}
          />
        </label>
        <button className="add-button" type="submit">Add</button>
      </form>
      <div className="btngroup">
        <button type="button" className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>All</button>
        <button type="button" className={filter === "pending" ? "active" : ""} onClick={() => setFilter("pending")}>Pending</button>
        <button type="button" className={filter === "completed" ? "active" : ""} onClick={() => setFilter("completed")}>Completed</button>
      </div>
      <div className="task-summary">
        <span>{tasks.length} total</span>
        <span>{pendingCount} pending</span>
        <span>{completedCount} completed</span>
        {completedCount > 0 && (
          <button type="button" onClick={clearCompleted}>Clear completed</button>
        )}
      </div>
      <div className="activity-row">
        {visibleTasks.length === 0 ? (
          <p className="empty-state">No tasks to show.</p>
        ) : (
          visibleTasks.map((task) => (
            <Activity
              key={task.id}
              name={task.name}
              description={task.description}
              task={task.task}
              reminder={task.reminder}
              completed={task.completed}
              onToggle={() => toggleTask(task.id)}
              onEdit={(title) => editTask(task.id, title)}
              onDelete={() => deleteTask(task.id)}
            />
          ))
        )}
      </div>
      <Footer />
    </div>
  );
}

export default App;