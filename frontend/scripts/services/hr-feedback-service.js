import { API_BASE } from "../config/api.js";
import { getToken } from "../utils/authStorage.js";

export async function fetchCandidateFeedback(candidateId) {
  const res = await fetch(`${API_BASE}/hr/feedback/${candidateId}`, {
    headers: {
      Authorization: "Bearer " + getToken(),
    },
  });

  if (!res.ok) throw new Error("Failed to load feedback");
  return res.json();
}
