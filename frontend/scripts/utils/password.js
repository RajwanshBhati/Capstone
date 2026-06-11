// password.js here I have created three functions, one for toggling the visibility of the password input field and another for evaluating the strength of the password and updating the UI accordingly.

export function setupPasswordToggle(toggleBtnId, inputId) {
  const btn = document.getElementById(toggleBtnId);
  const input = document.getElementById(inputId);

  if (!btn || !input) return;

  btn.addEventListener("click", () => {
    const isPassword = input.type === "password";

    input.type = isPassword ? "text" : "password";

    btn.innerHTML = isPassword
      ? `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C5 20 1 12 1 12a20.29 20.29 0 0 1 5.06-5.94" />
          <path d="M9.9 4.24A10.45 10.45 0 0 1 12 4c7 0 11 8 11 8a20.27 20.27 0 0 1-3.17 4.29" />
          <path d="M14.12 14.12A3 3 0 0 1 9.88 9.88" />
          <path d="M1 1l22 22" />
        </svg>
      `
      : `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      `;

    btn.setAttribute(
      "aria-label",
      isPassword ? "Hide password" : "Show password"
    );
  });
}
export function encodePasswordBase64(password) {
  return btoa(String.fromCharCode(...new TextEncoder().encode(password)));
}

export function evaluatePasswordStrength(password) {
  const fill = document.getElementById("strength-fill");
  const label = document.getElementById("strength-label");

  if (!fill || !label) return;

  if (!password) {
    fill.style.width = "0%";
    label.textContent = "";
    return;
  }

  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const levels = ["Weak", "Weak", "Fair", "Good", "Strong"];

  const pct = [20, 40, 60, 80, 100][Math.min(score, 4)];

  fill.style.width = pct + "%";
  label.textContent = levels[Math.min(score, 4)];
}
