import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import useSignIn from "react-auth-kit/hooks/useSignIn";
import { toast } from "react-toastify";

const GoogleAuthRedirect = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const error = searchParams.get("error");
  const userJson = searchParams.get("user");
  const signIn = useSignIn();
  const navigate = useNavigate();

  useEffect(() => {
    if (error === "user_not_found") {
      toast.error("No account found with your Google email.");
      navigate("/auth"); // or open AuthDialog with `isSignUp: true`
      return;
    }

    if (token && userJson) {
      const user = JSON.parse(decodeURIComponent(userJson));
      signIn({
        auth: { token, type: "Bearer" },
        userState: user,
      });

      toast.success("Signed in with Google!");
      navigate("/");
    } else {
      toast.error("Google login failed");
      navigate("/auth");
    }
  }, [token, error]);

  return null;
};

export default GoogleAuthRedirect;
