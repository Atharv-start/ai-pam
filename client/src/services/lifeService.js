import { API } from "./api";

export const getLife = () => fetch(`${API}/life`).then(r => r.json());
export const addLife = (category, content) =>
  fetch(`${API}/life`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ category, content }),
  });
