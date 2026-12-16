"use client";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import type { TrackerFormProps } from "@/lib/tracker-types";

export function TrackerForm({
  form,
  onSubmit,
  isSubmitting,
  canSubmit = true,
  onCancelEdit,
  children,
}: TrackerFormProps) {
  const label = onCancelEdit ? "Save Changes" : "Submit Activity Logger";
  const busyLabel = onCancelEdit ? "Saving..." : "Submitting...";

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {children}
        {canSubmit && (
          <div className="flex gap-3">
            {onCancelEdit && (
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={onCancelEdit}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            )}
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? busyLabel : label}
            </Button>
          </div>
        )}
      </form>
    </Form>
  );
}