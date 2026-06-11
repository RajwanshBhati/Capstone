// Re-export shared format helpers from central utils/format.js
export { formatSalary, formatDate, jobTypeLabel, jobTypeBadgeClass, statusBadgeClass } from "../utils/format.js";

// JD-specific alert helpers
export function showAlert(message, type = "error", boxId = "alert-box") {
  const box = document.getElementById(boxId);
  const msg = document.getElementById(
    boxId === "alert-box" ? "alert-message" : "modal-alert-message",
  );
  const icon = box ? box.querySelector(".alert-icon") : null;
  if (!box) return;
  box.className = `alert alert-${type}`;
  if (msg) msg.textContent = message;
  if (icon) icon.textContent = type === "success" ? "✓" : "!";
  box.style.display = "flex";
  if (type === "success") {
    setTimeout(() => {
      box.style.display = "none";
    }, 3000);
  }
}

export function hideAlert(boxId = "alert-box") {
  const box = document.getElementById(boxId);
  if (box) box.style.display = "none";
}

export function showFieldError(id, msg) {
  const el = document.getElementById(`${id}-error`);
  const input = document.getElementById(id);
  if (el) el.textContent = msg;
  if (input) input.classList.add("input-error");
}

export function clearAllErrors() {
  document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
  document.querySelectorAll(".input-error").forEach((el) => el.classList.remove("input-error"));
  hideAlert("modal-alert");
}
