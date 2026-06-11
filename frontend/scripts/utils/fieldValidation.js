export function showFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const error = document.getElementById(`${fieldId}-error`);

  if (input) input.classList.add("input-error");
  if (error) error.textContent = message;
}

export function clearFieldError(fieldId) {
  const input = document.getElementById(fieldId);
  const error = document.getElementById(`${fieldId}-error`);

  if (input) input.classList.remove("input-error", "input-success");
  if (error) error.textContent = "";
}

export function markFieldSuccess(fieldId) {
  const input = document.getElementById(fieldId);
  if (input) {
    input.classList.add("input-success");
    input.classList.remove("input-error");
  }
}

// Clears all field errors and input-error styling on the page
export function clearErrors() {
  document.querySelectorAll(".field-error").forEach((e) => (e.textContent = ""));
  document.querySelectorAll(".input-error").forEach((e) => e.classList.remove("input-error"));
}
