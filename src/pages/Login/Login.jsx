import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import loginImage from "../../assets/Login.jpg";
import logo from "../../assets/Logo.png";
import CaptchaBox from "./CaptchaBox";
import { loginUser, clearError } from "../../Store/Login/LoginSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux state
  const { isLoading, error: authError, isAuthenticated } = useSelector((state) => state.auth || {});

  // Local state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMeLocal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [localError, setLocalError] = useState("");

  // Sync Redux error → localError so it shows instantly
  useEffect(() => {
    if (authError) {
      setLocalError(authError);
    }
  }, [authError]);

  // Redirect if authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/brandfence/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Clear error on mount
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError(""); // Clear previous

    if (!captchaVerified) {
      setLocalError("Please complete the CAPTCHA verification.");
      return;
    }

    await dispatch(loginUser({ email: email.trim(), password }));
    // No need to handle result — error comes via authError → useEffect shows it
  };

  const handleRememberMeChange = (e) => {
    setRememberMeLocal(e.target.checked);
  };

  // Final error to show
  const displayError = localError;

  return (
    <div className="h-screen bg-gray-900 flex justify-center items-center">
      <div className="flex w-full bg-white shadow-2xl rounded-lg border-2 h-[100vh]">
        {/* Left Section */}
        <div className="w-full lg:w-1/2 bg-white p-12 flex flex-col justify-center items-center h-full">
          <div className="w-full max-w-md">
            {/* Logo & Title */}
            <div className="mb-8">
              <img src={logo} alt="Logo" className="h-10 mb-6" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5 flex flex-col items-center">

              {/* ERROR — NOW SHOWS PERFECTLY */}
              {displayError && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm w-full">
                  {displayError}
                </div>
              )}

              {/* Email */}
              <div className="w-full">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="text"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                  disabled={isLoading}
                />
              </div>

              {/* Password */}
              <div className="w-full">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition pr-12"
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    disabled={isLoading}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>

              {/* Remember / Forgot */}
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={handleRememberMeChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                    disabled={isLoading}
                  />
                  <label htmlFor="remember" className="ml-2 text-sm text-gray-700 cursor-pointer">
                    Remember me
                  </label>
                </div>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  Forgot Password?
                </a>
              </div>

              {/* Centered Captcha */}
              <div className="flex justify-center items-center">
                <CaptchaBox onVerified={setCaptchaVerified} />
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={!captchaVerified || isLoading}
                className={`w-[469px] py-3 rounded-lg font-semibold text-white transition duration-200 shadow-lg ${
                  captchaVerified && !isLoading
                    ? "bg-blue-600 hover:bg-blue-700 hover:shadow-xl"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                {isLoading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>

        {/* Right Section Image */}
        <div className="hidden lg:block w-1/2 relative">
          <img
            src={loginImage}
            alt="Security Illustration"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-transparent"></div>
        </div>
      </div>
    </div>
  );
};

export default Login;