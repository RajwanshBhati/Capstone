import { API_BASE } from "../config/api.js";
import { getToken } from "../utils/authStorage.js";

export async function fetchPanelInterviews() {
  const res = await fetch(`${API_BASE}/v1/panel/interviews`, {
    headers: {
      Authorization: "Bearer " + getToken(),
    },
  });

  if (!res.ok) throw new Error("Failed to load interviews");
  return res.json();
}

export async function submitFeedbackAPI(payload) {
  const res = await fetch(`${API_BASE}/interview/feedback`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json", // it tell backend to body came in json format
      Authorization: "Bearer " + getToken(),
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || "Feedback failed");
  }
}
