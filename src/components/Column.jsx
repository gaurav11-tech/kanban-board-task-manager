import { Droppable } from "@hello-pangea/dnd";
import Taskcard from "./Taskcard";

function Column({ title, tasks, droppableId, deleteTask, editTask }) {
  return (
   <Droppable droppableId={droppableId}>
  {(provided, snapshot) => (
    <div
      ref={provided.innerRef}
      {...provided.droppableProps}
      className={`column ${
        snapshot.isDraggingOver ? "column-drag-over" : ""
      }`}
    >
      <h3>{title}</h3>

      <div className="task-list">
        {tasks.map((task, index) => (
          <Taskcard
            key={task.id}
            task={task}
            index={index}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        ))}

        {provided.placeholder}
      </div>
    </div>
  )}
</Droppable>
  );
}

export default Column;