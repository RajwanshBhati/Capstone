import { API } from "./config/candidate-api.js";
import { formatSalary } from "./utils/format.js";
import { getToken, getAuthRole } from "./utils/authStorage.js";
import { redirectByRole } from "./utils/redirect.js";

const jobGrid = document.getElementById("homeJobGrid");
const loader = document.getElementById("homeLoader");
const noJobs = document.getElementById("noJobs");

function renderJobs(jobs) {
  jobGrid.innerHTML = "";

  jobs.forEach((job) => {
    const skills = (job.skillsRequired || [])
      .slice(0, 4)
      .map((skill) => `<span class="skill">${skill}</span>`)
      .join("");

    const card = document.createElement("div");
    card.className = "job-card";

    card.innerHTML = `
      <h3>${job.jobTitle || "Untitled Job"}</h3>
      <div class="job-meta">
        <span>${job.location || "Location not added"}</span>
        <span>${job.jobType || "Job Type"}</span>
        <span>${job.minExperience || 0}-${job.maxExperience || 0} yrs</span>
      </div>
      <p class="job-desc">${job.jobDescription || "No description available."}</p>
      <div class="skills">${skills}</div>
      <p class="salary"><strong>Salary:</strong> ${formatSalary(job.minSalary)} - ${formatSalary(job.maxSalary)}</p>
      <button class="btn btn-primary apply-btn" data-id="${job.id}">Apply Now</button>
    `;

    card.querySelector(".apply-btn").addEventListener("click", () => {
      localStorage.setItem("pendingApplyJdId", job.id);

      const token = getToken();
      const role = getAuthRole();

      if (!token || !role || role.toLowerCase() !== "candidate") {
        window.location.href = "./pages/login.html";
        return;
      }

      window.location.href = "./pages/candidate-dashboard.html";
    });

    jobGrid.appendChild(card);
  });
}

async function loadPublicJobs() {
  try {
    loader.classList.remove("hidden");
    const res = await fetch(API.HR.JD_LIST);
    const result = await res.json();
    const jobs = result?.data || [];

    loader.classList.add("hidden");

    if (!jobs.length) {
      noJobs.classList.remove("hidden");
      return;
    }

    renderJobs(jobs);
  } catch (error) {
    loader.classList.add("hidden");
    noJobs.classList.remove("hidden");
    noJobs.textContent = "Unable to load jobs. Please check backend server.";
  }
}

function setupHomeAuthButtons() {
  const token = getToken();
  const role = getAuthRole();

  if (!token || !role) return;

  const routes = {
    HR: "./pages/jd-management.html",
    CANDIDATE: "./pages/candidate-dashboard.html",
    PANEL: "./pages/panel-dashboard.html",
  };
  const dashboardPath = routes[role.toUpperCase()] || "./pages/login.html";

  const navActions = document.querySelector(".nav-actions");
  const heroButtons = document.querySelector(".hero-buttons");

  if (navActions) {
    navActions.innerHTML = `<a href="${dashboardPath}" class="btn btn-primary">Dashboard</a>`;
  }

  if (heroButtons) {
    heroButtons.innerHTML = `<a href="${dashboardPath}" class="btn btn-primary">Go to Dashboard</a>`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupHomeAuthButtons();
  loadPublicJobs();
});
