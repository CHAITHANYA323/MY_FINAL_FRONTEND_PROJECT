import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await api.get("/users", {
        params: {
          email: email.trim().toLowerCase(),
          password,
        },
      });

      if (response.data.length > 0) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.data[0])
        );

        // Navbar/App update immediately
        window.dispatchEvent(new Event("userChanged"));

        toast.success("Login Successful");

        setTimeout(() => {
          navigate("/products");
        }, 1000);
      } else {
        toast.error("Invalid Credentials");
      }
    } catch (error) {
      console.error(error);
      toast.error("Login Failed");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>

        <p className="subtitle">
          Welcome back! Please login to continue
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="submit-btn"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;