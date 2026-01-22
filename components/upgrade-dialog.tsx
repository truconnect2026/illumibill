"use client";

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/ui/dialog";
import { Button } from "@/ui/button";

export function UpgradeDialog({
  open,
  onOpenChange,
  onUpgrade,
  onBuyCredits
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpgrade: () => void;
  onBuyCredits: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upgrade to continue</DialogTitle>
          <DialogDescription>
            Free analyses are used. Purchase credits or unlock unlimited analysis with Pro.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onBuyCredits}>
            Buy 5 analyses
          </Button>
          <Button onClick={onUpgrade}>Subscribe Pro Unlimited</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
