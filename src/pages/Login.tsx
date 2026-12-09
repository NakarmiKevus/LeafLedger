import { useState } from "react";
import Logo from "../assets/logo.png";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [toggleBtn, setToggleBtn] = useState("login");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div>
      <div className="flex flex-col gap-4 justify-center items-center h-screen p-6">
        {/* logo */}
        <Link
          to="/"
          className="flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 hover:-translate-y-1"
        >
          <img src={Logo} alt="logo" className="w-8 h-auto" />
          <p>LeafLedger</p>
        </Link>

        {/* login */}
        <div className="flex flex-col items-center gap-6 bg-white p-6 rounded-2xl">
          <div className="flex gap-4 w-full bg-[#ebefed] justify-center p-2 rounded-2xl">
            <Button
              className="flex-1"
              onClick={() => setToggleBtn("login")}
              varient={toggleBtn === "login" ? "primary" : "secondary"}
            >
              Login
            </Button>
            <Button
              className="flex-1"
              onClick={() => setToggleBtn("signup")}
              varient={toggleBtn == "signup" ? "primary" : "secondary"}
            >
              Create account
            </Button>
          </div>

          {toggleBtn === "login" ? (
            <div className="flex flex-col gap-4 ">
              <h1>Welcome back</h1>
              <p className="text-slate-700 text-sm">
                Sign in to manage your monthly budget and saving pots.
              </p>

              <div className="flex flex-col gap-2">
                <p className="text-medium text-sm">Email address</p>
                <input
                  type="email"
                  placeholder="alex@example.com"
                  className="border  border-gray-200 px-4 py-2 rounded-xl"
                />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-medium text-sm">Password</p>
                <div className="relative">
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    placeholder="**********"
                    className="w-full border  border-gray-200 px-4 py-2 pr-12 rounded-xl"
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

              <Button onClick={() => navigate("/dashboard")}>Login</Button>
            </div>
          ) : (
            <div className="flex flex-col gap-4 ">
              <h1>Sign Up</h1>
              <p className="text-slate-700 text-sm">
                Sign up to manage your monthly budget and saving pots.
              </p>

              <div className="flex flex-col gap-2">
                <p className="text-medium text-sm">Email address</p>
                <input
                  type="email"
                  placeholder="alex@example.com"
                  className="border  border-gray-200 px-4 py-2 rounded-xl"
                />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-medium text-sm">Password</p>
                <div className="relative">
                  <input
                    type={showSignupPassword ? "text" : "password"}
                    placeholder="**********"
                    className="w-full border  border-gray-200 px-4 py-2 pr-12 rounded-xl"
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
              <div className="flex flex-col gap-2">
                <p className="text-medium text-sm">Confirm password</p>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="**********"
                    className="w-full border  border-gray-200 px-4 py-2 pr-12 rounded-xl"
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

              <Button onClick={() => navigate("/dashboard")}>Sign Up</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default Login;
