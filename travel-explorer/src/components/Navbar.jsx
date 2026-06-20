import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar({ darkMode, setDarkMode }) {
  const favorites = useSelector(
    (state) => state.favorites
  );

  let user = null;

  try {
    const storedUser = localStorage.getItem("user");
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    user = null;
  }

  return (
    <nav>
      <Link to="/">Home</Link>

      {!user ? (
        <>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </>
      ) : (
        <>
          <Link to="/products">Products</Link>

          <Link to="/favorites">
            ❤️ Favorites ({favorites.length})
          </Link>

          <span className="user-name">
            <span className="user-icon">👤</span>

            <span className="user-text">
              Welcome back,
              <strong> {user.name}</strong>
            </span>
          </span>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/logout">Logout</Link>
        </>
      )}

      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>
    </nav>
  );
}

export default Navbar;