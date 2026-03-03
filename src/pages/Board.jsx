import { DragDropContext } from "@hello-pangea/dnd";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Column from "../components/Column";

function Board() {

  const [darkMode, setDarkMode] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch {
      localStorage.removeItem("tasks");
      return [];
    }
  });

  /* ---------------- DARK MODE ---------------- */
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  /* ---------------- LOCAL STORAGE ---------------- */
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  /* ---------------- ADD TASK ---------------- */
  const handleAddTask = () => {
    if (!newTitle.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      title: newTitle,
      description: newDescription,
      status: "todo",
    };

    setTasks([...tasks, newTask]);
    setNewTitle("");
    setNewDescription("");
    setShowModal(false);
  };

  /* ---------------- DELETE TASK ---------------- */
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  /* ---------------- EDIT TASK ---------------- */
  const editTask = (id, updatedData) => {
  setTasks(tasks.map(task =>
    task.id === id ? { ...task, ...updatedData } : task
  ));
};

  /* ---------------- DRAG LOGIC ---------------- */
  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const { destination, draggableId } = result;

    setTasks(tasks.map(task =>
      task.id === draggableId
        ? { ...task, status: destination.droppableId }
        : task
    ));
  };

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Add Task Button */}
      <div className="add-task-wrapper">
        <button
          className="open-modal-btn"
          onClick={() => setShowModal(true)}
        >
          + Add Task
        </button>
      </div>

      {/* BOARD */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="board">

          <Column
            title="To Do"
            tasks={tasks.filter(t => t.status === "todo")}
            droppableId="todo"
            deleteTask={deleteTask}
            editTask={editTask}
          />

          <Column
            title="In Progress"
            tasks={tasks.filter(t => t.status === "progress")}
            droppableId="progress"
            deleteTask={deleteTask}
            editTask={editTask}
          />

          <Column
            title="Completed"
            tasks={tasks.filter(t => t.status === "completed")}
            droppableId="completed"
            deleteTask={deleteTask}
            editTask={editTask}
          />

        </div>
      </DragDropContext>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">

            <h2>Add New Task</h2>

            <input
              type="text"
              placeholder="Task Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />

            <textarea
              placeholder="Task Description"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
            />

            <div className="modal-actions">
              <button
                onClick={() => setShowModal(false)}
                className="cancel-btn"
              >
                Cancel
              </button>

              <button
                onClick={handleAddTask}
                className="save-btn"
              >
                Add Task
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default Board;