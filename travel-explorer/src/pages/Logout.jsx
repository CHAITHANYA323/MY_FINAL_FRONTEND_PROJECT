import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Logout() {
const navigate = useNavigate();

useEffect(() => {
localStorage.removeItem("user");

toast.success("Logout Successful");

navigate("/login", { replace: true });

 setTimeout(() => {
   window.location.reload();
 }, 100);

}, [navigate]);

return null;
}

export default Logout;