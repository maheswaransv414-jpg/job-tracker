import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // connect React (3000) → backend (5000)
});

export default api;

