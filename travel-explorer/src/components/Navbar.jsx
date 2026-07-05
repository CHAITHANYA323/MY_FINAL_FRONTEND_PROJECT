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

function Navbar({ darkMode, setDarkMode, user }) {
  const favorites = useSelector(
    (state) => state.favorites
  );

  return (
    <nav>
      <Link to="/">
        <FaHome className="nav-icon home-icon" />
        Home
      </Link>

      {!user ? (
        <>
          <Link to="/register">
            <FaUserPlus className="nav-icon register-icon" />
            Register
          </Link>

          <Link to="/login">
            <FaSignInAlt className="nav-icon login-icon" />
            Login
          </Link>
        </>
      ) : (
        <>
          <Link to="/products">
            <FaBoxOpen className="nav-icon products-icon" />
            Products
          </Link>

          <Link to="/favorites">
            <FaHeart className="nav-icon favorite-icon" />
            Favorites ({favorites.length})
          </Link>

          <span className="user-name">
            <span className="user-icon">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="Profile"
                className="profile-globe"
              />
            </span>

            <span className="user-text">
              Welcome back,
              <strong> {user.name}</strong>
            </span>
          </span>

          <Link to="/dashboard">
            <FaTachometerAlt className="nav-icon dashboard-icon" />
            Dashboard
          </Link>

          <Link to="/logout">
            <FaSignOutAlt className="nav-icon logout-icon" />
            Logout
          </Link>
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