import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { getAuthUser, setAuthUser, clearAuthUser, type AuthUser } from "@/lib/auth";
import { AuthDialog } from "@/components/auth-dialog";

interface AuthContextType {
  user: AuthUser | null;
  signIn: (displayName: string) => void;
  signOut: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);

  useEffect(() => {
    const stored = getAuthUser();
    setUser(stored);
    setIsLoading(false);
    
    if (!stored) {
      setShowDialog(true);
    }
  }, []);

  const signIn = (displayName: string) => {
    const newUser = setAuthUser(displayName);
    setUser(newUser);
    setShowDialog(false);
  };

  const signOut = () => {
    clearAuthUser();
    setUser(null);
    setShowDialog(true);
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, isLoading }}>
      <AuthDialog open={showDialog} onAuth={signIn} />
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
