import axios from "axios";

const api = axios.create({
  baseURL: "https://my-react-project-2.onrender.com",
});

export default api;
