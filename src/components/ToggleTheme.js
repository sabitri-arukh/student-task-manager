import { useEffect, useState } from "react";
function ToggleTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("stm_theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("stm_theme", theme);
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <button
      type="button"
      className="btn btn-outline-secondary btn-sm"
      aria-label="Toggle theme"
      onClick={toggle}
    >
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>
  );
}

export default ToggleTheme;
