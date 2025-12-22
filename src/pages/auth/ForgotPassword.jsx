import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function ForgotPassword() {
  const { sendOtp, resetPassword } = useAuth();

  const [step, setStep] = useState(1); // 1 = email, 2 = otp+password
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    email: "",
    otp: "",
    newPassword: "",
  });

  const handleChange = (key) => (e) =>
    setForm({ ...form, [key]: e.target.value });

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setLoading(true);
    try {
      await sendOtp(form.email);
      setMsg("OTP sent to your email.");
      setStep(2);
    } catch (err) {
      console.error(err);
      setError("Failed to send OTP. Please check email.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setLoading(true);
    try {
      await resetPassword(form.email, form.otp, form.newPassword);
      setMsg("Password updated successfully. You can login now.");
    } catch (err) {
      console.error(err);
      setError("Failed to reset password. Check OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8">
        <h1 className="text-xl font-bold text-slate-900 mb-1">
          Forgot Password
        </h1>
        <p className="text-xs text-slate-500 mb-4">
          We’ll send a one-time OTP to your email to reset your password.
        </p>

        {msg && (
          <p className="text-[11px] text-emerald-600 mb-2 text-center">
            {msg}
          </p>
        )}
        {error && (
          <p className="text-[11px] text-red-600 mb-2 text-center">
            {error}
          </p>
        )}

        {step === 1 && (
          <form className="space-y-4" onSubmit={handleSendOtp}>
            <input
              className="input"
              type="email"
              placeholder="Registered email"
              onChange={handleChange("email")}
            />
            <button
              className="w-full py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form className="space-y-4" onSubmit={handleReset}>
            <input
              className="input"
              placeholder="OTP"
              onChange={handleChange("otp")}
            />
            <input
              className="input"
              type="password"
              placeholder="New Password"
              onChange={handleChange("newPassword")}
            />
            <button
              className="w-full py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold"
              disabled={loading}
            >
              {loading ? "Updating..." : "Reset Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
