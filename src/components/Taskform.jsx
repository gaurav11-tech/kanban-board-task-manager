import { useState } from "react";

function Taskform({ addTask }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page refresh
    if (!title.trim()) return;
    addTask(title);
    setTitle("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="container">
        <div className="input-group">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
          />
          <button type="submit">Add Task</button>
        </div>
      </div>
    </form>
  );
}

export default Taskform;