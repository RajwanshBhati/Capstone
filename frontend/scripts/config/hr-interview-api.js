import { API_BASE } from "./api.js";
import { getToken } from "../utils/authStorage.js";

export const HR_CANDIDATE_API = {
  candidates: `${API_BASE}/hr/candidates`,
  panels: `${API_BASE}/v1/panel/list`,
  scheduleInterview: `${API_BASE}/interview/schedule`,
  updateCandidateStatus: `${API_BASE}/interview/status`,
  onboardCandidate: `${API_BASE}/candidates/onboard`,
};

export function getHrCandidateHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: "Bearer " + getToken(),
  };
}
