export function formatSalary(val) {
  if (!val) return "—";
  const num = parseFloat(val);
  if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
  return `₹${num.toLocaleString("en-IN")}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function jobTypeLabel(type) {
  const map = {
    FULL_TIME: "Full Time",
    CONTRACT: "Contract",
    REMOTE: "Remote",
  };
  return map[type] || type;
}

export function jobTypeBadgeClass(type) {
  const map = {
    FULL_TIME: "badge-full-time",
    CONTRACT: "badge-contract",
    REMOTE: "badge-remote",
  };
  return map[type] || "";
}

export function statusBadgeClass(status) {
  const map = {
    ACTIVE: "badge-active",
    INACTIVE: "badge-inactive",
    CLOSED: "badge-closed",
  };
  return map[status] || "";
}
