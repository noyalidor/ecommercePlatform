import { useNavigate } from "react-router-dom";
import AuthDialog from "../Dialogs/AuthDialog";
import { useAuthStatus } from "../../Context/AuthStatusContext";
import { useEffect, useState } from "react";

const AuthDialogWrapper = () => {
  const navigate = useNavigate();
  const { setIsAuthenticated } = useAuthStatus();

  const [isOpen, setIsOpen] = useState<boolean>(true);

  const handleClose = () => {
    setIsOpen(false);

    navigate("/", { replace: true });
  };

  return (
    <AuthDialog
      open={isOpen}
      handleClose={handleClose}
      setIsAuthenticated={setIsAuthenticated}
    />
  );
};

export default AuthDialogWrapper;
