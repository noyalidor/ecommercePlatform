import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import useSignIn from "react-auth-kit/hooks/useSignIn";
import { toast } from "react-toastify";

const GoogleAuthRedirect = () => {
  const [searchParams] = useSearchParams();
  const error = searchParams.get("error");
  const signIn = useSignIn();
  const navigate = useNavigate();

  useEffect(() => {
    if (error === "user_not_found") {
      toast.error("No account found with your Google email.");
      navigate("/auth");
      return;
    }

    const token = document.cookie
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith("_auth="))
      ?.slice("_auth=".length);

    if (!token) {
      toast.error("Google login failed");
      navigate("/auth");
      return;
    }

    fetch("/users/details", { credentials: "include" })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("profile");
        }
        const user = await response.json();
        signIn({
          auth: { token: decodeURIComponent(token), type: "Bearer" },
          userState: { email: user.email, role: user.role },
        });
        toast.success("Signed in with Google!");
        navigate("/");
      })
      .catch(() => {
        toast.error("Google login failed");
        navigate("/auth");
      });
  }, [error, navigate, signIn]);

  return null;
};

export default GoogleAuthRedirect;
