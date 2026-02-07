import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  headers: {
    "Content-Type": "application/json"
  }
});

// TASK APIS
export const fetchTasks = () => api.get("/api/tasks");
export const createTask = (data) => api.post("/api/tasks", data);
export const updateTask = (id, data) => api.put(`/api/tasks/${id}`, data);
export const deleteTask = (id) => api.delete(`/api/tasks/${id}`);
export const API = "http://localhost:5000/api";

export default api;
