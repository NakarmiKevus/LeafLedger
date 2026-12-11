import { useState, type FormEvent } from "react";
import Logo from "../assets/logo.png";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/useAuth";

function Login() {
  const navigate = useNavigate();

  const { login, signup } = useAuth();

  const [toggleBtn, setToggleBtn] = useState("login");

  // Password visibility
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form values
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Loading and error
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Login
  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await login(loginEmail, loginPassword);
      navigate("/dashboard");
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Something went wrong";

      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Signup
  const handleSignup = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (signupPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsSubmitting(true);

    try {
      await signup(signupEmail, signupPassword);
      navigate("/dashboard");
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Something went wrong";

      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-4 justify-center items-center h-screen p-6">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 hover:-translate-y-1"
        >
          <img src={Logo} alt="logo" className="w-8 h-auto" />
          <p>LeafLedger</p>
        </Link>

        {/* Login / Signup */}
        <div className="flex flex-col items-center gap-6 bg-white p-6 rounded-2xl">
          {/* Toggle buttons */}
          <div className="flex gap-4 w-full bg-[#ebefed] justify-center p-2 rounded-2xl">
            <Button
              className="flex-1"
              onClick={() => {
                setToggleBtn("login");
                setError("");
              }}
              varient={toggleBtn === "login" ? "primary" : "secondary"}
            >
              Login
            </Button>

            <Button
              className="flex-1"
              onClick={() => {
                setToggleBtn("signup");
                setError("");
              }}
              varient={toggleBtn === "signup" ? "primary" : "secondary"}
            >
              Create account
            </Button>
          </div>

          {/* Error message */}
          {error && <p className="text-red-500 text-sm w-full">{error}</p>}

          {/* LOGIN FORM */}
          {toggleBtn === "login" ? (
            <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full">
              <h1>Welcome back</h1>

              <p className="text-slate-700 text-sm">
                Sign in to manage your monthly budget and saving pots.
              </p>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <p className="text-medium text-sm">Email address</p>

                <input
                  type="email"
                  placeholder="alex@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  className="border border-gray-200 px-4 py-2 rounded-xl"
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">
                <p className="text-medium text-sm">Password</p>

                <div className="relative">
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    placeholder="**********"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                    className="w-full border border-gray-200 px-4 py-2 pr-12 rounded-xl"
                  />

                  <button
                    type="button"
                    onClick={() => setShowLoginPassword((visible) => !visible)}
                    aria-label={
                      showLoginPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600"
                  >
                    {showLoginPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              <Button type="submit">
                {isSubmitting ? "Logging in..." : "Login"}
              </Button>
            </form>
          ) : (
            /* SIGNUP FORM */
            <form
              onSubmit={handleSignup}
              className="flex flex-col gap-4 w-full"
            >
              <h1>Sign Up</h1>

              <p className="text-slate-700 text-sm">
                Sign up to manage your monthly budget and saving pots.
              </p>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <p className="text-medium text-sm">Email address</p>

                <input
                  type="email"
                  placeholder="alex@example.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  required
                  className="border border-gray-200 px-4 py-2 rounded-xl"
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">
                <p className="text-medium text-sm">Password</p>

                <div className="relative">
                  <input
                    type={showSignupPassword ? "text" : "password"}
                    placeholder="**********"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full border border-gray-200 px-4 py-2 pr-12 rounded-xl"
                  />

                  <button
                    type="button"
                    onClick={() => setShowSignupPassword((visible) => !visible)}
                    aria-label={
                      showSignupPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600"
                  >
                    {showSignupPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="flex flex-col gap-2">
                <p className="text-medium text-sm">Confirm password</p>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="**********"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="w-full border border-gray-200 px-4 py-2 pr-12 rounded-xl"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((visible) => !visible)
                    }
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              <Button type="submit">
                {isSubmitting ? "Creating account..." : "Sign Up"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
