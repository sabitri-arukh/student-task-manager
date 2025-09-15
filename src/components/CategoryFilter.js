import { useTasks } from "../context/TasksContext";

function CategoryFilter() {
  const { category, setCategory, CATEGORIES } = useTasks();
  return (
    <div className="d-flex gap-2 justify-content-end">
      <div className="btn-group" role="group" aria-label="Category filter">
        <button
          className={`btn btn-outline-primary ${
            category === "All" ? "active" : ""
          }`}
          onClick={() => setCategory("All")}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`btn btn-outline-primary ${
              category === c ? "active" : ""
            }`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;
