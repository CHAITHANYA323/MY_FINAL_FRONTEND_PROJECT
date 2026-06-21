import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  FaHome,
  FaUserPlus,
  FaSignInAlt,
  FaBoxOpen,
  FaHeart,
  FaTachometerAlt,
  FaSignOutAlt,
} from "react-icons/fa";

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
      {/* Home */}
      <Link to="/">
        <FaHome className="nav-icon home-icon" />
        Home
      </Link>

      {!user ? (
        <>
          {/* Register */}
          <Link to="/register">
            <FaUserPlus className="nav-icon register-icon" />
            Register
          </Link>

          {/* Login */}
          <Link to="/login">
            <FaSignInAlt className="nav-icon login-icon" />
            Login
          </Link>
        </>
      ) : (
        <>
          {/* Products */}
          <Link to="/products">
            <FaBoxOpen className="nav-icon products-icon" />
            Products
          </Link>

          {/* Favorites */}
          <Link to="/favorites">
            <FaHeart className="nav-icon favorite-icon" />
            Favorites ({favorites.length})
          </Link>

          {/* User Profile */}
          <span className="user-name">
            <span className="user-icon">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="Import World Hub"
                className="profile-globe"
              />
            </span>

            <span className="user-text">
              Welcome back,
              <strong> {user.name}</strong>
            </span>
          </span>

          {/* Dashboard */}
          <Link to="/dashboard">
            <FaTachometerAlt className="nav-icon dashboard-icon" />
            Dashboard
          </Link>

          {/* Logout */}
          <Link to="/logout">
            <FaSignOutAlt className="nav-icon logout-icon" />
            Logout
          </Link>
        </>
      )}

      {/* Dark Mode */}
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