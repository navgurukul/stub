import { addDays, format, isSameDay } from "date-fns";

import { getISTDateTime } from "./utils";

/** Whether something can still be changed, by the deadline the server gives for it. */
export function isStillOpen(until?: string | null): until is string {
  return Boolean(until) && Date.now() < new Date(until as string).getTime();
}

/** The deadline in India's time, such as "7:00 AM tomorrow". */
export function formatDeadline(until: string): string {
  const deadline = getISTDateTime(new Date(until));
  const today = getISTDateTime();
  const day = isSameDay(deadline, today)
    ? "today"
    : isSameDay(deadline, addDays(today, 1))
      ? "tomorrow"
      : format(deadline, "d MMM");
  return `${format(deadline, "h:mm a")} ${day}`;
}
