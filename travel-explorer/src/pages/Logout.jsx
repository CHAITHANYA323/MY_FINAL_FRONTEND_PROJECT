import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("user");

    // Notify App/Navbar immediately
    window.dispatchEvent(new Event("userChanged"));

    toast.success("Logout Successful");

    navigate("/login", { replace: true });
  }, [navigate]);

  return null;
}

export default Logout;