"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface ComingSoonDialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

export default function ComingSoonDialog({
  open,
  onClose,
  title = "Coming Soon",
  description = "We're building something incredible. Stay tuned for updates.",
}: ComingSoonDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-[440px] gap-5 p-7 sm:max-w-[440px] sm:p-9">
        <Badge variant="warning">In Development</Badge>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <p className="border-t border-border-glass pt-4 text-sm text-text-muted">
          Follow our updates to be the first to know when we launch.
        </p>
      </DialogContent>
    </Dialog>
  );
}
