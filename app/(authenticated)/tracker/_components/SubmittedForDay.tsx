"use client";

import { DeleteOwnLeaveButton } from "@/app/_components/DeleteOwnLeaveButton";
import { Button } from "@/components/ui/button";
import { formatDeadline, isStillOpen } from "@/lib/edit-window";
import type { LeaveEntry } from "@/lib/dashboard-type";
import type { SubmittedForDayProps } from "@/lib/tracker-types";
import { cn, getLeaveDurationLabel } from "@/lib/utils";

const LEAVE_STATUS: Record<string, { label: string; className: string }> = {
  pending: {
    label: "pending approval",
    className: "border-amber-200 bg-amber-50 text-amber-800",
  },
  approved: {
    label: "approved",
    className: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  rejected: {
    label: "declined",
    className: "border-border bg-secondary-background text-muted-foreground",
  },
};

const leaveStatus = (leave: LeaveEntry) =>
  LEAVE_STATUS[leave.state ?? "approved"] ?? LEAVE_STATUS.approved;

/** What is already there for the chosen day, and what can still be changed about it. */
export function SubmittedForDay({
  day,
  editingId,
  onEdit,
  onLeaveDeleted,
}: SubmittedForDayProps) {
  const entries = day.timesheet?.entries ?? [];
  const leaves = day.leaves?.entries ?? [];
  const editableUntil = day.timesheet?.editableUntil;
  const canEdit = isStillOpen(editableUntil);

  return (
    <section className="rounded-base border border-border p-4 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold">Submitted for this day</h3>
        {entries.length > 0 && (
          <p className="text-xs text-muted-foreground">
            {canEdit ? `Editable until ${formatDeadline(editableUntil)}` : "Read-only"}
          </p>
        )}
      </div>

      {entries.length === 0 && leaves.length === 0 && (
        <p className="text-sm text-muted-foreground">Nothing submitted yet.</p>
      )}

      {entries.map((entry) => (
        <div
          key={entry.id}
          className={cn(
            "space-y-1 rounded-base border border-border p-3",
            entry.id === editingId && "bg-secondary-background"
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="min-w-0 text-sm">
              <span className="font-semibold">{entry.projectName || "No project"}</span>
              {entry.departmentName && (
                <span className="text-muted-foreground"> - {entry.departmentName}</span>
              )}
            </p>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-sm font-medium tabular-nums">{entry.hours}h</span>
              {canEdit && (
                <Button
                  type="button"
                  variant="neutral"
                  size="sm"
                  disabled={entry.id === editingId}
                  onClick={() => onEdit(entry)}
                  aria-label={`Edit the entry for ${entry.projectName || "this day"}`}
                >
                  {entry.id === editingId ? "Editing" : "Edit"}
                </Button>
              )}
            </div>
          </div>
          <p className="text-sm text-muted-foreground whitespace-pre-wrap break-words">
            {entry.taskDescription}
          </p>
        </div>
      ))}

      {leaves.map((leave) => (
        <div
          key={leave.requestId}
          className={cn(
            "flex flex-wrap items-center justify-between gap-3 rounded-base border p-3 text-sm",
            leaveStatus(leave).className
          )}
        >
          <span>
            <span className="font-semibold">{leave.leaveType.name}</span>
            {` (${getLeaveDurationLabel(leave)}) - ${leaveStatus(leave).label}`}
          </span>
          {leave.requestId && leave.startDate && leave.endDate && (
            <DeleteOwnLeaveButton
              requestId={leave.requestId}
              leaveName={leave.leaveType.name}
              startDate={leave.startDate}
              endDate={leave.endDate}
              deletableUntil={leave.deletableUntil}
              onDeleted={onLeaveDeleted}
            />
          )}
        </div>
      ))}
    </section>
  );
}
