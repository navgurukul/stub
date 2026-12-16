import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";

export function EditOwnEntryButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={onClick}
      title="Edit entry"
      aria-label="Edit entry"
    >
      <Pencil className="h-3.5 w-3.5" />
    </Button>
  );
}
