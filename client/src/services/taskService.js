import { API } from "./api";

export const getTasks = () => fetch(`${API}/tasks`).then(r => r.json());
export const addTask = (title) =>
  fetch(`${API}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
