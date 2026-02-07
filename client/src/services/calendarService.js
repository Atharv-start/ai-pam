import { API } from "./api";

export const getEvents = () => fetch(`${API}/calendar`).then(r => r.json());
export const addEvent = (title, date) =>
  fetch(`${API}/calendar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, date }),
  });
