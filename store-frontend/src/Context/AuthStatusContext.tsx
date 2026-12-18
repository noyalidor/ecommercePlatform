// hooks/useAuthStatus.ts
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";

type AuthStatusContextType = {
  isAuthOpen:boolean;
  openAuthDialog: () => void;
  closeAuthDialog: () => void;
  
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
};

const AuthStatusContext = createContext<AuthStatusContextType | undefined>(
  undefined
);

export const AuthStatusProvider = ({ children }: { children: ReactNode }) => {
  const auth = useAuthUser();

  const [isAuthenticated, setIsAuthenticated] = useState(!!auth);
  const [isAuthOpen, setisAuthOpen] = useState<boolean>(false);

  useEffect(() => {
    setIsAuthenticated(!!auth);
  }, [auth]);

  const openAuthDialog = () => setisAuthOpen(true);

  const closeAuthDialog = () => setisAuthOpen(false); 

  return (
    <AuthStatusContext.Provider value={{ isAuthenticated, setIsAuthenticated , isAuthOpen,openAuthDialog,closeAuthDialog}}>
      {children}
    </AuthStatusContext.Provider>
  );
};

export const useAuthStatus = (): AuthStatusContextType => {
  const context = useContext(AuthStatusContext);
  if (!context) {
    throw new Error("useAuthStatus must be used within an AuthStatusProvider");
  }
  return context;
};
