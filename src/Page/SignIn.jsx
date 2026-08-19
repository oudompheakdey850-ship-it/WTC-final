import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import logoNextgen from "../assets/nav img/logo nextgen.jpg";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
} from "react-icons/fa";

// Import Firebase authentication instance (adjust path if your firebase.js is located elsewhere)
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Signin() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      console.log("Signed in successfully!");
      navigate("/"); // Redirect to home page after successful login
    } catch (error) {
      console.error("Sign in error:", error.message);
      // Clean up Firebase error message text for a cleaner UI alert
      setErrorMsg(error.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-xl">
        {/* Back to Home */}
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-blue-600"
        >
          <FaArrowLeft size={13} />
          Back to Home
        </Link>

        {/* Logo and Header */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center justify-center">
            <img
              src={logoNextgen}
              alt="NextGen Coding Logo"
              className="h-16 w-16 rounded-full border-2 border-blue-200 object-contain shadow-md"
            />
          </Link>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-gray-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Sign in to continue your coding journey with{" "}
            <span className="font-semibold text-gray-800">NextGen</span>{" "}
            <span className="font-semibold text-blue-600">Coding</span>
          </p>
        </div>

        {/* Error Message Alert */}
        {errorMsg && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-center text-sm text-red-600 border border-red-200">
            {errorMsg}
          </div>
        )}

        {/* Sign In Form */}
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email Address
            </label>

            <div className="relative mt-2">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <FaEnvelope />
              </span>

              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>

            <div className="relative mt-2">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <FaLock />
              </span>

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-10 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 transition hover:text-gray-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Remember Me / Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center text-gray-600">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2">Remember me</span>
            </label>

            <button
              type="button"
              className="font-medium text-blue-600 transition hover:text-blue-500"
            >
              Forgot password?
            </button>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:opacity-50"
          >
            {loading && (
              <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
            )}
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Contact Instructor */}
          <p className="pt-2 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/contact"
              className="font-semibold text-blue-600 transition hover:text-blue-500"
            >
              Contact instructor
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}
