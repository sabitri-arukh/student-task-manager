import { useTasks } from "../context/TasksContext";

function SearchBar() {
  const { query, setQuery } = useTasks();
  return (
    <input
      aria-label="search"
      type="search"
      className="form-control"
      placeholder="Search tasks..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}
export default SearchBar;
