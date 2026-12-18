import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";
import type { Dispatch, FC, SetStateAction } from "react";
import { authService } from "../../Services/auth.service";
import { useMutation } from "@tanstack/react-query";
import useSignIn from "react-auth-kit/hooks/useSignIn";
import { toast } from "react-toastify";
import { isAxiosError, type AxiosError } from "axios";
import { userService } from "../../Services/user.service";
import GoogleButton from "react-google-button";

interface AuthDialogProps {
  open: boolean;
  handleClose: () => void;
  setIsAuthenticated: (value: boolean) => void;
}

const AuthDialog: FC<AuthDialogProps> = ({
  open,
  handleClose,
  setIsAuthenticated,
}) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const signIn = useSignIn();

  useEffect(() => {
    fetch("/auth/providers")
      .then((response) => response.json())
      .then((data) => setGoogleEnabled(Boolean(data.google)))
      .catch(() => setGoogleEnabled(false));
  }, []);

  const signInMutation = useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      return await authService.signIn(email, password);
    },
    onSuccess: (data) => {
      signIn({
        auth: { token: data.access_token, type: "Bearer" },
        userState: data.user,
      });
      setIsAuthenticated(true);
      handleClose();
      toast.success("Login successfully");
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        console.error("Login failed:", message);
        toast.error(message);
      } else {
        console.error("Unexpected error:", error);
      }
    },
  });

  const signUpMutation = useMutation({
    mutationFn: async ({
      firstName,
      lastName,
      email,
      password,
    }: {
      firstName: string;
      lastName: string;
      email: string;
      password: string;
    }) => {
      return await userService.signUp(email, firstName, lastName, password);
    },
    onSuccess: (data) => {
      toast.success("Account created successfully! Please sign in.");
      setIsSignUp(false);
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        console.error("Sign up failed:", message);
        toast.error(`Sign up failed, try again later`);
      } else {
        console.error("Unexpected error:", error);
      }
    },
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries((formData as any).entries());

    if (isSignUp) {
      const firstName = formJson.firstName;
      const lastName = formJson.lastName;
      const email = formJson.email;
      const password = formJson.password;
      signUpMutation.mutate({ firstName, lastName, email, password });
    } else {
      const email = formJson.email;
      const password = formJson.password;
      signInMutation.mutate({ email, password });
    }
  };

  const handleToggleForm = () => {
    setIsSignUp(!isSignUp);
  };

  const handleDialogClose = () => {
    setIsSignUp(false); // Reset to sign in form when dialog closes
    handleClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleDialogClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          component: "form",
          onSubmit: handleSubmit,
          sx: {
            borderRadius: 2,
          },
        },
      }}
    >
      <Box sx={{ textAlign: "center" }}>
        <DialogTitle
          sx={{
            pb: 1,
            fontSize: "1.5rem",
            fontWeight: "bold",
            fontFamily: "poppins",
            color: "#2e4a3f",
          }}
        >
          {isSignUp ? "Sign Up" : "Sign In"}
        </DialogTitle>

        <DialogContent sx={{ px: 3, py: 2 }}>
          <DialogContentText
            sx={{ mb: 3, color: "text.secondary", fontFamily: "poppins" }}
          >
            {isSignUp
              ? "Create a new account by filling out the form below."
              : "Please enter your email and password to sign in to your account."}
          </DialogContentText>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {isSignUp && (
              <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                <TextField
                  autoFocus
                  required
                  margin="dense"
                  id="firstName"
                  name="firstName"
                  label="First Name"
                  type="text"
                  fullWidth
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                    "& .MuiInputLabel-root": {
                      fontFamily: "poppins",
                    },
                  }}
                />
                <TextField
                  autoFocus
                  required
                  margin="dense"
                  id="lastName"
                  name="lastName"
                  label="Last Name"
                  type="text"
                  fullWidth
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                    "& .MuiInputLabel-root": {
                      fontFamily: "poppins",
                    },
                  }}
                />
              </Box>
            )}

            <TextField
              autoFocus={!isSignUp}
              required
              margin="dense"
              id="email"
              name="email"
              label="Email Address"
              type="email"
              fullWidth
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                },
                "& .MuiInputLabel-root": {
                  fontFamily: "poppins",
                },
              }}
            />

            <TextField
              required
              margin="dense"
              id="password"
              name="password"
              label="Password"
              type="password"
              fullWidth
              variant="outlined"
              inputProps={{
                minLength: 8,
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                },
                "& .MuiInputLabel-root": {
                  fontFamily: "poppins",
                },
              }}
            />
          </Box>

          {/* Toggle between Sign In and Sign Up */}
          <Box sx={{ mt: 2, textAlign: "center" }}>
            <Typography
              variant="body2"
              sx={{ fontFamily: "poppins", color: "text.secondary" }}
            >
              {isSignUp ? "Already have an account?" : "Don't have an account?"}
              <Button
                onClick={handleToggleForm}
                sx={{
                  ml: 1,
                  color: "#2e4a3f",
                  fontFamily: "poppins",
                  textTransform: "none",
                  textDecoration: "underline",
                  "&:hover": {
                    backgroundColor: "transparent",
                    textDecoration: "underline",
                  },
                }}
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </Button>
            </Typography>
          </Box>

          {!isSignUp && googleEnabled && (
            <Box
              sx={{
                fontFamily: "poppins",
                textTransform: "none",
                borderRadius: 2,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <GoogleButton
                type="light"
                onClick={() => {
                  window.location.href = "/auth/google";
                }}
              />
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3, justifyContent: "center", gap: 2 }}>
          <Button
            onClick={handleDialogClose}
            variant="outlined"
            sx={{
              backgroundColor: "transparent",
              color: "#2e4a3f",
              borderColor: "#2e4a3f",
              fontFamily: "poppins",
              fontSize: 16,
              px: 4,
              py: 1,
              borderRadius: 2,
              "&:hover": {
                backgroundColor: "#2e4a3f",
                color: "white",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={signInMutation.isPending || signUpMutation.isPending}
            sx={{
              backgroundColor: "#2e4a3f",
              color: "white",
              fontFamily: "poppins",
              fontSize: 16,
              px: 4,
              py: 1,
              borderRadius: 2,
              "&:hover": {
                backgroundColor: "#1e2f25",
              },
              "&:disabled": {
                backgroundColor: "#ccc",
              },
            }}
          >
            {signInMutation.isPending || signUpMutation.isPending
              ? "Loading..."
              : isSignUp
              ? "Sign Up"
              : "Sign In"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default AuthDialog;
