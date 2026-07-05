import axios from "axios";

const api = axios.create({
  baseURL: "https://my-react-backend-files.onrender.com",
});

export default api;
