import { useTasks } from "../context/TasksContext";
import TaskItem from "./TaskItem";

function TaskList() {
  const { filtered, loading } = useTasks();

  if (loading) return <p>Loading tasks…</p>;
  if (filtered.length === 0)
    return <p className="text-muted">No tasks match your filters yet.</p>;

  return (
    <div className="row g-3">
      {filtered.map((task) => (
        <div key={task.id} className="col-12">
          <TaskItem task={task} />
        </div>
      ))}
    </div>
  );
}

export default TaskList;
