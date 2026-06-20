import { Link } from "react-router-dom";
import "../styles/NotFound.css";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you are looking for
        does not exist.
      </p>

      <Link to="/" className="home-btn">
        🏠 Back To Home
      </Link>
    </div>
  );
}

export default NotFound;