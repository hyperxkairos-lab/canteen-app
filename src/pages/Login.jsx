import React, { useState } from "react";
import { Link } from "react-router-dom";
import { SiCodechef } from "react-icons/si";
import { Eye, EyeClosed, Cookie, Hamburger, Pizza } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password, rememberMe });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* MASTERPIECE Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Geometric Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `linear-gradient(#22C39B 1px, transparent 1px),
                             linear-gradient(90deg, #22C39B 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>

        {/* Enhanced Floating Food Icons - Responsive Sizing */}
        <div className="absolute top-16 left-8 sm:top-20 sm:left-16 text-[#22C39B]/20 animate-float">
          <Hamburger className="w-6 h-6 sm:w-7 sm:h-7" />
        </div>
        <div className="absolute top-24 right-12 sm:top-32 sm:right-24 text-[#22C39B]/25 animate-float-delayed">
          <Pizza className="w-6 h-6 sm:w-7 sm:h-7" />
        </div>
        <div className="absolute bottom-20 left-12 sm:bottom-28 sm:left-24 text-[#22C39B]/20 animate-float-slow">
          <Cookie className="w-6 h-6 sm:w-7 sm:h-7" />
        </div>
        <div className="absolute bottom-24 right-8 sm:bottom-32 sm:right-16 text-[#22C39B]/25 animate-float-delayed-slow">
          <Hamburger className="w-6 h-6 sm:w-7 sm:h-7" />
        </div>
        <div className="hidden sm:block absolute top-12 left-1/3 text-[#22C39B]/20 animate-float">
          <Pizza className="w-7 h-7" />
        </div>
        <div className="hidden lg:block absolute bottom-16 right-1/3 text-[#22C39B]/25 animate-float-slow">
          <Cookie className="w-7 h-7" />
        </div>

        {/* Advanced Gradient Mesh */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 -left-20 w-48 h-48 sm:w-72 sm:h-72 bg-[#22C39B]/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 -right-20 w-48 h-48 sm:w-72 sm:h-72 bg-[#22C39B]/10 rounded-full blur-3xl animate-pulse-delayed"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 sm:w-64 sm:h-64 bg-[#22C39B]/5 rounded-full blur-3xl animate-pulse-slow"></div>
        </div>

        {/* Animated Connection Lines */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-px h-20 bg-[#22C39B] animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/3 w-20 h-px bg-[#22C39B] animate-pulse-delayed"></div>
        </div>
      </div>

      {/* RESPONSIVE Login Card - Masterpiece */}
      <div className="relative z-10 w-full max-w-[90vw] sm:max-w-md mx-auto">
        {/* Glow Effect Container */}
        <div className="relative">
          {/* Outer Glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-[#22C39B] to-[#1DA58A] rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>

          {/* Inner Glow */}
          <div className="absolute -inset-2 bg-gradient-to-r from-[#22C39B] to-[#1DA58A] rounded-3xl blur-lg opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>

          {/* Main Card */}
          <div className="relative bg-gray-800/95 backdrop-blur-2xl rounded-2xl sm:rounded-3xl border border-gray-700/60 shadow-2xl shadow-black/50 p-6 sm:p-8 transform transition-all duration-500 hover:shadow-3xl hover:shadow-[#22C39B]/20 group">
            {/* Enhanced Header */}
            <div className="text-center mb-6 sm:mb-8">
              <div className="flex justify-center mb-3 sm:mb-4">
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#22C39B] via-[#22C39B] to-[#1DA58A] rounded-2xl flex items-center justify-center shadow-2xl shadow-[#22C39B]/30 transform hover:scale-105 transition-transform duration-300">
                    <SiCodechef className="text-white text-2xl sm:text-3xl" />
                  </div>
                  <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-4 h-4 sm:w-6 sm:h-6 bg-[#22C39B] rounded-full animate-ping opacity-75"></div>
                </div>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white mb-2 sm:mb-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Canteen<span className="text-[#22C39B]">App</span>
              </h1>
              <p className="text-gray-400 text-sm sm:text-lg font-light">
                Sign in to your delicious campus journey
              </p>
            </div>

            {/* Enhanced Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {/* Email Field */}
              <div className="space-y-2 sm:space-y-3">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-300"
                >
                  Email Address
                </label>
                <div className="relative group">
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 sm:py-4 bg-gray-700/60 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-3 focus:ring-[#22C39B]/30 focus:border-[#22C39B] transition-all duration-300 backdrop-blur-sm group-hover:border-gray-500 text-sm sm:text-base"
                    placeholder="Enter your email"
                    required
                  />
                  <div className="absolute inset-y-0 right-3 sm:right-4 flex items-center">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-[#22C39B] transition-colors duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2 sm:space-y-3">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-300"
                >
                  Password
                </label>
                <div className="relative group">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 sm:py-4 bg-gray-700/60 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-3 focus:ring-[#22C39B]/30 focus:border-[#22C39B] transition-all duration-300 backdrop-blur-sm group-hover:border-gray-500 pr-12 text-sm sm:text-base"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute inset-y-0 right-3 sm:right-4 flex items-center text-gray-400 hover:text-[#22C39B] transition-colors duration-300 focus:outline-none"
                  >
                    {showPassword ? (
                      <EyeClosed className="w-4 h-4 sm:w-5 sm:h-5" />
                    ) : (
                      <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <label className="flex items-center space-x-2 sm:space-x-3 cursor-pointer group flex-1 min-w-[140px]">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 sm:w-6 sm:h-6 border-2 rounded-lg transition-all duration-300 flex items-center justify-center group-hover:border-[#22C39B] ${
                        rememberMe
                          ? "bg-[#22C39B] border-[#22C39B] shadow-lg shadow-[#22C39B]/25"
                          : "bg-gray-700 border-gray-500"
                      }`}
                    >
                      {rememberMe && (
                        <svg
                          className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300 font-medium whitespace-nowrap">
                    Remember me
                  </span>
                </label>
                <button
                  type="button"
                  className="text-sm text-[#22C39B] hover:text-[#1DA58A] transition-colors duration-300 font-semibold hover:underline whitespace-nowrap"
                >
                  Forgot password?
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#22C39B] via-[#22C39B] to-[#1DA58A] text-white py-3 sm:py-4 px-6 rounded-xl font-bold text-base sm:text-lg shadow-2xl shadow-[#22C39B]/30 hover:shadow-3xl hover:shadow-[#22C39B]/40 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#22C39B]/30 focus:ring-offset-2 focus:ring-offset-gray-800 group"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Sign In</span>
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
              </button>
            </form>

            {/* Enhanced Divider */}
            <div className="relative my-6 sm:my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-600/60"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 sm:px-4 bg-gray-800 text-gray-400 font-medium text-xs sm:text-sm">
                  New to CanteenApp?
                </span>
              </div>
            </div>

            {/* Sign Up Link */}
            <div className="text-center">
              <Link
                to="/signup"
                className="inline-flex items-center text-base sm:text-lg text-[#22C39B] hover:text-[#1DA58A] transition-all duration-300 font-bold group"
              >
                Create your account
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 ml-2 sm:ml-3 transform group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Enhanced Footer */}
        <div className="text-center mt-6 sm:mt-8">
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            © 2024 CanteenApp. Crafting memorable campus dining experiences.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
