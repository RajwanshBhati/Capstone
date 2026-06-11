// import { showToast } from "../utils/toast.js";
// import { API_BASE } from "../config/api.js";
// import { getToken } from "../utils/authStorage.js";
// import { showFieldError, clearErrors } from "../utils/fieldValidation.js";

// const PANEL_API = `${API_BASE}/v1/panel`;
// const panelModal = document.getElementById("panel-modal");
// const openPanelModalBtn = document.getElementById("open-panel-modal-btn");
// const closePanelModalBtn = document.getElementById("close-panel-modal");

// const form = document.getElementById("panel-form");
// const tableBody = document.getElementById("panel-table-body");

// function getValue(id) {
//   const element = document.getElementById(id);
//   return element ? element.value.trim() : "";
// }

// if (form) {
//   form.addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const payload = {
//       fullName: getValue("name"),
//       email: getValue("email"),
//       mobile: getValue("mobile"),
//       organization: getValue("organization"),
//       designation: getValue("designation"),
//     };

//     clearErrors();

//     let isValid = true;

//     if (!payload.fullName) {
//       showFieldError("name", "Full name is required.");
//       isValid = false;
//     }

//     if (!payload.email) {
//       showFieldError("email", "Email is required.");
//       isValid = false;
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
//       showFieldError("email", "Enter a valid email address.");
//       isValid = false;
//     }

//     if (!payload.mobile) {
//       showFieldError("mobile", "Mobile number is required.");
//       isValid = false;
//     } else if (!/^[6-9]\d{9}$/.test(payload.mobile)) {
//       showFieldError("mobile", "Enter a valid 10-digit mobile number.");
//       isValid = false;
//     }

//     if (!payload.organization) {
//       showFieldError("organization", "Organization is required.");
//       isValid = false;
//     }

//     if (!payload.designation) {
//       showFieldError("designation", "Designation is required.");
//       isValid = false;
//     }

//     if (!isValid) {
//       return;
//     }

//     const btn = form.querySelector("button[type='submit']");
//     const oldText = btn?.textContent || "Create Panel";

//     if (btn) {
//       btn.disabled = true;
//       btn.textContent = "Creating...";
//     }

//     try {
//       const res = await fetch(`${PANEL_API}/create`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${getToken()}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       let data = {};
//       try { data = await res.json(); } catch { }

//       if (!res.ok) {
//         showToast(data.message || "Error creating panel", "error");
//         return;
//       }

//       showToast("Panel created and activation email sent!", "success");
//       form.reset();
//       panelModal?.classList.add("hidden");
//       loadPanels();
//     } catch (err) {
//       showToast("Server error", "error");
//     } finally {
//       if (btn) {
//         btn.disabled = false;
//         btn.textContent = oldText;
//       }
//     }
//   });
// }

// async function loadPanels() {
//   const token = getToken();
//   if (!token || !tableBody) return;

//   try {
//     const res = await fetch(`${PANEL_API}/list`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });

//     if (!res.ok) return;

//     const data = await res.json();
//     tableBody.innerHTML = "";

//     if (!data || data.length === 0) {
//       tableBody.innerHTML = `<tr><td colspan="5">No panel members found</td></tr>`;
//       return;
//     }

//     data.forEach((panel) => {
//       const row = document.createElement("tr");
//       row.innerHTML = `
//         <td>${panel.fullName || "-"}</td>
//         <td>${panel.email || "-"}</td>
//         <td>${panel.mobile || "-"}</td>
//         <td>${panel.organization || "-"}</td>
//         <td>${panel.designation || "-"}</td>
//       `;
//       tableBody.appendChild(row);
//     });
//   } catch (err) {
//     console.error("Error loading panels:", err);
//   }
// }

// if (document.readyState === "loading") {
//   document.addEventListener("DOMContentLoaded", loadPanels);
// } else {
//   loadPanels();
// }
// openPanelModalBtn?.addEventListener("click", () => {
//   panelModal?.classList.remove("hidden");
// });

// closePanelModalBtn?.addEventListener("click", () => {
//   panelModal?.classList.add("hidden");
// });

// panelModal?.addEventListener("click", (event) => {
//   if (event.target.id === "panel-modal") {
//     panelModal.classList.add("hidden");
//   }
// });
// window.loadPanels = loadPanels;



import { showToast } from "../utils/toast.js";
import { API_BASE } from "../config/api.js";
import { getToken } from "../utils/authStorage.js";
import { showFieldError, clearErrors } from "../utils/fieldValidation.js";

const PANEL_API = `${API_BASE}/v1/panel`;

function getValue(id) {
  const element = document.getElementById(id);
  return element ? element.value.trim() : "";
}

async function loadPanels(tableBody) {
  const token = getToken();

  if (!token || !tableBody) {
    return;
  }

  try {
    const res = await fetch(`${PANEL_API}/list`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      return;
    }

    const data = await res.json();
    tableBody.innerHTML = "";

    if (!data || data.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="5">No panel members found</td>
        </tr>
      `;
      return;
    }

    data.forEach((panel) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${panel.fullName || "-"}</td>
        <td>${panel.email || "-"}</td>
        <td>${panel.mobile || "-"}</td>
        <td>${panel.organization || "-"}</td>
        <td>${panel.designation || "-"}</td>
      `;

      tableBody.appendChild(row);
    });
  } catch (err) {
    console.error("Error loading panels:", err);
  }
}

export function initPanelManagement() {
  const panelModal = document.getElementById("panel-modal");
  const openPanelModalBtn = document.getElementById("open-panel-modal-btn");
  const closePanelModalBtn = document.getElementById("close-panel-modal");
  const form = document.getElementById("panel-form");
  const tableBody = document.getElementById("panel-table-body");

  if (!form || !tableBody) {
    return;
  }

  openPanelModalBtn?.addEventListener("click", () => {
    panelModal?.classList.remove("hidden");
  });

  closePanelModalBtn?.addEventListener("click", () => {
    panelModal?.classList.add("hidden");
    clearErrors();
  });

  panelModal?.addEventListener("click", (event) => {
    if (event.target.id === "panel-modal") {
      panelModal.classList.add("hidden");
      clearErrors();
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors();

    const payload = {
      fullName: getValue("name"),
      email: getValue("email"),
      mobile: getValue("mobile"),
      organization: getValue("organization"),
      designation: getValue("designation"),
    };

    let isValid = true;

    if (!payload.fullName) {
      showFieldError("name", "Full name is required.");
      isValid = false;
    }

    if (!payload.email) {
      showFieldError("email", "Email is required.");
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      showFieldError("email", "Enter a valid email address.");
      isValid = false;
    }

    if (!payload.mobile) {
      showFieldError("mobile", "Mobile number is required.");
      isValid = false;
    } else if (!/^[6-9]\d{9}$/.test(payload.mobile)) {
      showFieldError("mobile", "Enter a valid 10-digit mobile number.");
      isValid = false;
    }

    if (!payload.organization) {
      showFieldError("organization", "Organization is required.");
      isValid = false;
    }

    if (!payload.designation) {
      showFieldError("designation", "Designation is required.");
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    const btn = form.querySelector("button[type='submit']");
    const oldText = btn?.textContent || "Create Panel";

    if (btn) {
      btn.disabled = true;
      btn.textContent = "Creating...";
    }

    try {
      const res = await fetch(`${PANEL_API}/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(payload),
      });

      let data = {};

      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok) {
        showToast(data.message || "Error creating panel", "error");
        return;
      }

      showToast("Panel created and activation email sent!", "success");
      form.reset();
      panelModal?.classList.add("hidden");
      clearErrors();

      await loadPanels(tableBody);
    } catch (err) {
      showToast("Server error", "error");
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = oldText;
      }
    }
  });

  loadPanels(tableBody);
}
