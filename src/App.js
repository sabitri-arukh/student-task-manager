import Header from "./components/Header";
import ToggleTheme from "./components/ToggleTheme";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";
import { TasksProvider } from "./context/TasksContext";

export default function App() {
  return (
    <TasksProvider>
      <Header />

      <main className="container container-narrow my-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h3 m-0">Student Task Manager</h1>
          <ToggleTheme />
        </div>

        <div className="row g-3 mb-3">
          <div className="col-12 col-md-6">
            <SearchBar />
          </div>
          <div className="col-12 col-md-6">
            <CategoryFilter />
          </div>
        </div>

        <div className="mb-4">
          <TaskForm />
        </div>

        <TaskList />
      </main>

      <Footer />
    </TasksProvider>
  );
}
