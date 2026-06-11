import { API_BASE } from "../config/api.js";
import { getToken, clearAuthData } from "../utils/authStorage.js";

function authHeaders() {
  const token = getToken();
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

export async function fetchAllJDs() {
  const res = await fetch(`${API_BASE}/hr/jd`, {
    method: "GET",
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error(`Failed to load JDs. Status: ${res.status}`);
  }
  return res.json();
}

export async function createJD(payload) {
  const res = await fetch(`${API_BASE}/hr/jd`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function updateJD(id, payload) {
  const res = await fetch(`${API_BASE}/hr/jd/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    throw new Error(data?.message || "Update failed");
  }
  return data;
}

export async function updateJDStatus(id, status) {
  const res = await fetch(
    `${API_BASE}/hr/jd/${id}/status?status=${encodeURIComponent(status)}`,
    {
      method: "PATCH",
      headers: authHeaders(),
    },
  );

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    throw new Error(data?.message || "Status update failed");
  }
  return data;
}

export async function deleteJD(id) {
  const res = await fetch(`${API_BASE}/hr/jd/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  return res.json();
}

export async function logoutAPI() {
  try {
    await fetch(`${API_BASE}/auth/logout`, {
      method: "POST",
      headers: authHeaders(),
    });
  } catch (err) {
    // ignore
  } finally {
    clearAuthData();
    window.location.href = "login.html";
  }
}
