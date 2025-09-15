import { useTasks } from "../context/TasksContext";

function TaskItem({ task }) {
  const { toggleComplete, deleteTask, updateTask } = useTasks();

  const onTitleChange = (e) =>
    updateTask(task.id, { title: e.target.textContent });

  return (
    <article className="card task-card" data-completed={task.completed}>
      <div className="card-body d-flex gap-3 align-items-start">
        <div className="form-check mt-1">
          <input
            className="form-check-input"
            type="checkbox"
            role="checkbox"
            aria-checked={task.completed}
            checked={task.completed}
            onChange={() => toggleComplete(task.id)}
          />
        </div>

        <div className="flex-grow-1">
          <h2
            className={`h5 mb-1 title ${task.completed ? "completed" : ""}`}
            contentEditable
            suppressContentEditableWarning
            onBlur={onTitleChange}
          >
            {task.title}
          </h2>
          {task.description && (
            <p className="mb-1 text-body-secondary">{task.description}</p>
          )}
          <div className="d-flex align-items-center gap-2">
            <span className="badge text-bg-info-subtle border category-badge">
              {task.category}
            </span>
            {task.dueDate && (
              <span className="badge text-bg-secondary">
                Due: {task.dueDate}
              </span>
            )}
          </div>
        </div>

        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-danger btn-sm"
            aria-label={`delete ${task.title}`}
            onClick={() => deleteTask(task.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskItem;
