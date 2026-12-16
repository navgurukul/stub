"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import apiClient from "@/lib/api-client";
import { API_PATHS } from "@/lib/constants";
import { formatDeadline, isStillOpen } from "@/lib/edit-window";
import { clearTimesheetCache } from "@/lib/leave-timesheet-validator";
import { extractErrorMessage } from "@/lib/utils";

interface DeleteOwnLeaveButtonProps {
  requestId: number;
  leaveName: string;
  startDate: string;
  endDate: string;
  deletableUntil?: string | null;
  onDeleted: () => void;
}

/** Takes back your own leave request. Shows nothing once the server no longer allows it. */
export function DeleteOwnLeaveButton({
  requestId,
  leaveName,
  startDate,
  endDate,
  deletableUntil,
  onDeleted,
}: DeleteOwnLeaveButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isStillOpen(deletableUntil)) return null;

  const start = format(parseISO(startDate), "d MMM yyyy");
  const period =
    startDate === endDate
      ? `on ${start}`
      : `from ${start} to ${format(parseISO(endDate), "d MMM yyyy")}`;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await apiClient.delete(
        API_PATHS.LEAVES_OWN_REQUEST_DELETE.replace("{id}", String(requestId))
      );
      clearTimesheetCache();
      toast.success("Leave request deleted", {
        description: `${leaveName} ${period}`,
      });
      setIsOpen(false);
      onDeleted();
    } catch (error) {
      toast.error("Failed to delete leave request", {
        description: extractErrorMessage(error, "Please try again."),
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="neutral"
          size="sm"
          title={`You can delete this until ${formatDeadline(deletableUntil)}`}
        >
          Delete
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle>Delete this leave request?</DialogTitle>
          <DialogDescription>
            {leaveName} {period}.
            {startDate !== endDate && " This deletes the whole request."} The
            time goes back to your balance.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            type="button"
            variant="neutral"
            onClick={() => setIsOpen(false)}
            disabled={isDeleting}
          >
            Keep it
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
