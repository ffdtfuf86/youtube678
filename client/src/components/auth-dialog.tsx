import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User } from "lucide-react";

interface AuthDialogProps {
  open: boolean;
  onAuth: (displayName: string) => void;
}

export function AuthDialog({ open, onAuth }: AuthDialogProps) {
  const [displayName, setDisplayName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (displayName.trim()) {
      onAuth(displayName.trim());
    }
  };

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-md" onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Welcome to StudyConnect
          </DialogTitle>
          <DialogDescription>
            Enter your name to start connecting with study partners
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="displayName">Your Name</Label>
            <Input
              id="displayName"
              placeholder="e.g., Alex Johnson"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              data-testid="input-display-name"
              autoFocus
            />
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={!displayName.trim()}
            data-testid="button-submit-name"
          >
            Continue
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
