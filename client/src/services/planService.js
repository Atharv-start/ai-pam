import { API } from "./api";

export const getPlan = () => fetch(`${API}/plan/today`).then(r => r.json());
