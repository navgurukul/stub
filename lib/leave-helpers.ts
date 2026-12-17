/** The order leave types are listed in. All others follow alphabetically. */
export const LEAVE_TYPE_PRIORITY = [
  "privilege leave",
  "intern leave",
  "casual leave",
  "wellness leave",
];

const FIRST_BLOCKED_LEAVE_DATE = new Date(2027, 0, 1);
export const LEAVE_APPLICATION_CUTOFF_MESSAGE =
  "Leave applications for 2027 are not available until January 1, 2027.";

// Keep 2027 unavailable until local midnight starts that year.
export function isLeaveApplicationDateBlockedByCutoff(date: Date) {
  return (
    date.getFullYear() === FIRST_BLOCKED_LEAVE_DATE.getFullYear() &&
    new Date() < FIRST_BLOCKED_LEAVE_DATE
  );
}

export function isLeaveApplicationDateDisabled(date: Date) {
  return date < new Date(1900, 0, 1) || isLeaveApplicationDateBlockedByCutoff(date);
}

export const formatLeaveDaysValue = (days: number) => {
  const normalized = Math.round((days + Number.EPSILON) * 100) / 100;
  return Number.isInteger(normalized)
    ? String(normalized)
    : String(normalized)
      .replace(/\.0+$/, "")
      .replace(/(\.\d*[1-9])0+$/, "$1");
};

export function isCompOffLeaveType(leaveType?: { name?: string; code?: string }) {
  const normalizedName = String(leaveType?.name ?? "").trim().toLowerCase();
  const normalizedCode = String(leaveType?.code ?? "").trim().toLowerCase();

  return (
    normalizedName === "comp off" ||
    normalizedName === "compensatory leave" ||
    normalizedCode === "compensatory_leave" ||
    normalizedCode === "compensatory-leave" ||
    normalizedCode === "compensatory"
  );
}

export function getDisplayLeaveTypeName(name: string) {
  const normalizedName = name.trim().toLowerCase();
  if (normalizedName === "comp off") {
    return "Compensatory Leave";
  }
  return name;
}

export const getLeaveCategory = (leaveCode?: string, leaveName?: string) => {
  const normalizedCode = String(leaveCode ?? "")
    .trim()
    .toUpperCase();
  const normalizedName = String(leaveName ?? "")
    .trim()
    .toLowerCase();

  const isEarnedLeave =
    normalizedCode === "PL" ||
    normalizedCode === "INTERN" ||
    normalizedCode === "CL" ||
    normalizedCode === "WL" ||
    normalizedName === "comp off" ||
    normalizedName === "casual leave" ||
    normalizedName === "wellness leave";

  return isEarnedLeave
    ? {
        label: "Earned Leave",
        className: "bg-emerald-50 text-emerald-700 border-emerald-200",
      }
    : {
        label: "Special Leave",
        className: "bg-amber-50 text-amber-700 border-amber-200",
      };
};
