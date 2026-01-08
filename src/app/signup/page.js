"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";

export default function SignupPage() {
  // State variables for form data, errors, loading status, password visibility, and password strength
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");

  // Tailwind CSS custom colors based on the provided image
  const colors = {
    darkBrown: "#7B4019",
    orange: "#FF8C00", // Adjusted from the image to a more vibrant orange for UI elements
    lightOrange: "#FFDAB9", // Peachpuff, a lighter orange shade
    cream: "#FFF8DC", // Cornsilk, a creamy yellow
  };

  /**
   * Validates the form fields.
   * @returns {object} An object containing validation errors, if any.
   */
  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = "Name is required.";
    if (!form.email.trim()) errors.email = "Email is required.";
    else if (!/\S+@\S+\.\S/.test(form.email)) errors.email = "Invalid email format.";
    if (!form.password.trim()) errors.password = "Password is required.";
    else if (form.password.length < 6) errors.password = "Password must be at least 6 characters.";
    return errors;
  };

  /**
   * Checks the strength of the given password.
   * @param {string} password - The password string to check.
   * @returns {string} "Weak", "Medium", or "Strong".
   */
  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1; // Uppercase letters
    if (/[0-9]/.test(password)) strength += 1; // Numbers
    if (/[\W_]/.test(password)) strength += 1; // Special characters

    if (strength === 4) return "Strong";
    if (strength >= 2) return "Medium";
    return "Weak";
  };

  /**
   * Handles the form submission.
   * @param {Event} e - The form submission event.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError({}); // Clear previous errors
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setError(validationErrors);
      toast.error("Please correct the errors in the form.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setError({ global: data.error || "Signup failed" });
        toast.error(data.error || "Signup failed. Please try again.");
        return;
      }

      toast.success("Signup successful! Redirecting...");
      // Attempt to sign in the user after successful signup
      await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: true,
        callbackUrl: "/", // Redirect to home page after login
      });
    } catch (err) {
      setError({ global: "Something went wrong. Please try again later." });
      toast.error("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // Main container with gradient background
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: `linear-gradient(to bottom right, ${colors.cream}, ${colors.lightOrange})`,
      }}
    >
      <Toaster position="top-center" reverseOrder={false} /> {/* Toast notifications */}

      {/* Main signup card with motion animation */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 w-full max-w-md border"
        style={{ borderColor: colors.orange }}
      >
        <h2
          className="text-3xl font-extrabold text-center mb-6"
          style={{ color: colors.darkBrown }}
        >
          Create Your Account
        </h2>

        {/* Global error message display */}
        {error.global && (
          <p className="text-red-600 text-center mb-4 text-sm">{error.global}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name Input */}
          <div>
            <label
              htmlFor="name"
              className="block font-semibold mb-1"
              style={{ color: colors.darkBrown }}
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border ${
                error.name ? "border-red-500" : "border-gray-300"
              } focus:ring-2 focus:ring-offset-2`}
              style={{
                outlineColor: colors.orange,
                borderColor: error.name ? "red" : "#D1D5DB", // Default gray-300
                "--tw-ring-color": colors.orange, // Custom ring color
              }}
              placeholder="Your name"
              aria-invalid={error.name ? "true" : "false"}
              aria-describedby={error.name ? "name-error" : null}
            />
            {error.name && (
              <p id="name-error" className="text-red-500 text-sm mt-1">
                {error.name}
              </p>
            )}
          </div>

          {/* Email Input */}
          <div>
            <label
              htmlFor="email"
              className="block font-semibold mb-1"
              style={{ color: colors.darkBrown }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border ${
                error.email ? "border-red-500" : "border-gray-300"
              } focus:ring-2 focus:ring-offset-2`}
              style={{
                outlineColor: colors.orange,
                borderColor: error.email ? "red" : "#D1D5DB",
                "--tw-ring-color": colors.orange,
              }}
              placeholder="example@email.com"
              aria-invalid={error.email ? "true" : "false"}
              aria-describedby={error.email ? "email-error" : null}
            />
            {error.email && (
              <p id="email-error" className="text-red-500 text-sm mt-1">
                {error.email}
              </p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <label
              htmlFor="password"
              className="block font-semibold mb-1"
              style={{ color: colors.darkBrown }}
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) => {
                  const pwd = e.target.value;
                  setForm({ ...form, password: pwd });
                  setPasswordStrength(checkPasswordStrength(pwd));
                }}
                className={`w-full px-4 py-3 pr-10 rounded-xl border ${
                  error.password ? "border-red-500" : "border-gray-300"
                } focus:ring-2 focus:ring-offset-2`}
                style={{
                  outlineColor: colors.orange,
                  borderColor: error.password ? "red" : "#D1D5DB",
                  "--tw-ring-color": colors.orange,
                }}
                placeholder="Create a password"
                aria-invalid={error.password ? "true" : "false"}
                aria-describedby={error.password ? "password-error" : "password-strength-info"}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-sm text-gray-500 hover:text-darkBrown focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{ "--tw-ring-color": colors.orange }}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.5 10.5 0 0 1-4.279 5.894m-1.832-5.832A1.5 1.5 0 0 1 12 10.5a1.5 1.5 0 0 1 1.5 1.5m-1.5 0v.008M12 12.75a.75.75 0 0 0 .75-.75H12v.75Z"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                  </svg>
                )}
              </button>
            </div>
            {error.password && (
              <p id="password-error" className="text-red-500 text-sm mt-1">
                {error.password}
              </p>
            )}
            {form.password && (
              <p
                id="password-strength-info"
                className={`text-sm mt-1 ${
                  passwordStrength === "Weak"
                    ? "text-red-500"
                    : passwordStrength === "Medium"
                    ? "text-yellow-600"
                    : "text-green-600"
                }`}
              >
                Password Strength: {passwordStrength}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full text-white py-3 rounded-xl font-semibold transition duration-300 ease-in-out transform hover:scale-105"
            style={{ backgroundColor: colors.orange }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = colors.darkBrown)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = colors.orange)}
          >
            {loading ? "Creating account..." : "Signup"}
          </button>
        </form>
        {/* Divider */}
        <div className="my-6 text-center text-sm text-gray-500">
          <span className="relative inline-block">
            <span
              className="absolute inset-x-0 top-1/2 h-px bg-gray-300 transform -translate-y-1/2"
              aria-hidden="true"
            ></span>
            <span className="relative bg-white px-3">or continue with</span>
          </span>
        </div>

        {/* Social Signup Button (Google) */}
        <button
          onClick={() => signIn("google", { callbackUrl: "/" })}
          className="w-full flex items-center justify-center bg-white border py-2 rounded-xl font-medium transition duration-300 ease-in-out transform hover:scale-105"
          style={{ borderColor: colors.orange, color: colors.darkBrown }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = colors.lightOrange)}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "white")}
        >
          {/* Using a simple Google SVG icon for demonstration */}
          <svg
            className="w-5 h-5 mr-2"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.24 10.284V14.4h6.84c-.21 1.14-.76 2.06-1.56 2.68-.8.62-1.84.96-3.08.96-2.88 0-5.2-2.32-5.2-5.2s2.32-5.2 5.2-5.2c1.44 0 2.64.6 3.6 1.56l2.88-2.88c-1.8-1.8-4.2-2.88-7.2-2.88-4.96 0-9 4.04-9 9s4.04 9 9 9c4.84 0 8.52-3.44 8.52-8.76 0-.6-.08-1.2-.16-1.8H12.24z"
            />
          </svg>
          Continue with Google
        </button>

        {/* Login Link */}
        <p className="text-sm text-center mt-6" style={{ color: colors.darkBrown }}>
          Already a user?{" "}
          <a href="/login" className="font-semibold hover:underline" style={{ color: colors.orange }}>
            Login here
          </a>
        </p>
      </motion.div>
    </div>
  );
}
    