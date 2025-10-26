import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Video } from "lucide-react";
import { SiGoogle } from "react-icons/si";

export function Header() {
  const handleSignIn = () => {
    console.log("Sign in with Google clicked");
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
          <Button
            onClick={handleSignIn}
            data-testid="button-sign-in"
          >
            <SiGoogle className="w-4 h-4 mr-2" />
            Sign In
          </Button>
        </div>
      </div>
    </header>
  );
}
