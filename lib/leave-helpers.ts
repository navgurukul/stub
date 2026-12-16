import type { LeaveApprovals, LeaveApprover } from "./leave-types";

const APPROVER_NAMES: Record<LeaveApprover, string> = { manager: "the manager", pnc: "PnC" };

/** "Waiting for PnC", "Waiting for the manager and PnC", or null when nobody is missing. */
export function describeWaitingFor(waitingFor?: LeaveApprover[] | null) {
  if (!waitingFor?.length) return null;
  return `Waiting for ${waitingFor.map((who) => APPROVER_NAMES[who]).join(" and ")}`;
}

/** "Approved by Asha. Waiting for PnC", or null for leave that one person approves. */
export function describeApprovals(approvals?: LeaveApprovals | null) {
  const waiting = describeWaitingFor(approvals?.waitingFor);
  if (!approvals || !waiting) return null;
  const given = approvals.manager ?? approvals.pnc;
  const by = given?.name ?? (approvals.manager ? APPROVER_NAMES.manager : APPROVER_NAMES.pnc);
  return given ? `Approved by ${by}. ${waiting}` : waiting;
}

/** The order leave types are listed in. All others follow alphabetically. */
export const LEAVE_TYPE_PRIORITY = [
  "privilege leave",
  "intern leave",
  "casual leave",
  "wellness leave",
];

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
