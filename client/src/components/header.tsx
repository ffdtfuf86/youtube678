import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Video, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Header() {
  const { user, signOut } = useAuth();

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-sm bg-background/80 border-b">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-md bg-primary/10">
            <Video className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xl font-bold">StudyConnect</span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user && (
            <>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-card border">
                <Avatar className="w-6 h-6">
                  <AvatarFallback className="text-xs">
                    {getInitials(user.displayName)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{user.displayName}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={signOut}
                data-testid="button-sign-out"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
