import { Draggable } from "@hello-pangea/dnd";
import { useState, useEffect } from "react";
import { SquarePen, Trash2 } from "lucide-react";

function Taskcard({ task, index, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);
  const [newDesc, setNewDesc] = useState(task.description || "");

  useEffect(() => {
    setNewTitle(task.title);
    setNewDesc(task.description || "");
  }, [task]);

  const handleSave = () => {
    if (!newTitle.trim()) return;

    editTask(task.id, {
      title: newTitle,
      description: newDesc,
    });

    setIsEditing(false);
  };

  return (
    <Draggable draggableId={task.id.toString()} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            ...provided.draggableProps.style,
          }}
          className={`task-card ${
            snapshot.isDragging ? "dragging" : ""
          }`}
        >
          {isEditing ? (
            <>
              <input
                className="edit-input"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Task Title"
              />

              <textarea
                className="edit-textarea"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Task Description"
              />

              <button className="save-btn" onClick={handleSave}>
                Save
              </button>
            </>
          ) : (
            <>
              <h4>{task.title}</h4>

              {task.description && (
                <p className="task-desc">{task.description}</p>
              )}

              <div className="task-actions">
                <button onClick={() => setIsEditing(true)}>
                  <SquarePen size={18} />
                </button>

                <button onClick={() => deleteTask(task.id)}>
                  <Trash2 size={18} />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </Draggable>
  );
}

export default Taskcard;