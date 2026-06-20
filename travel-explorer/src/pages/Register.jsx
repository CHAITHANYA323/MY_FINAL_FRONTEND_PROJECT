import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  function handleChange(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  }

//   async function handleSubmit(e) {
//     e.preventDefault();

//     try {
//       // await api.post("/users", user);

//       // // Success Message
//       // toast.success("Registration Successful");

//       // setTimeout(() => {
//       //   navigate("/login");
//       // }, 1000);
//       const response = await api.post("/users", user);

// // Auto Login
// localStorage.setItem(
//   "user",
//   JSON.stringify(response.data)
// );

// toast.success("Registration Successful");

// setTimeout(() => {
//   navigate("/dashboard", {
//     replace: true,
//   });
// }, 1000);


//     } catch (error) {
//       console.log(error);

//       // Error Message
//       toast.error("❌ Registration Failed");
//     }
//   }

// async function handleSubmit(e) {
//   e.preventDefault();

//   try {
//     const response = await api.post("/users", user);

//     localStorage.setItem(
//       "user",
//       JSON.stringify(response.data)
//     );

//     toast.success("Registration Successful");

//     setTimeout(() => {
//       navigate("/dashboard", {
//         replace: true,
//       });
//     }, 1000);

//   } catch (error) {
//     console.log(error);
//     toast.error("❌ Registration Failed");
//   }
// }
    async function handleSubmit(e) {
  e.preventDefault();

  try {
    await api.post("/users", user);

    toast.success("Registration Successful");

    setTimeout(() => {
      navigate("/login", {
        replace: true,
      });
    }, 1000);

  } catch (error) {
    console.log(error);
    toast.error("❌ Registration Failed");
  }
}

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="submit-btn"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;