import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Password reset link sent (dummy)");
    navigate("/auth");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-96 p-8 rounded-2xl shadow-lg space-y-4"
      >
        <h2 className="text-xl font-semibold text-center">
          Reset Password
        </h2>

        <input
          type="email"
          placeholder="Enter registered email"
          className="border w-full p-3 rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button className="w-full py-3 bg-blue-600 text-white rounded-lg">
          Send Reset Link
        </button>

        <p
          className="text-sm text-center text-blue-600 cursor-pointer"
          onClick={() => navigate("/auth")}
        >
          Back to login
        </p>
      </form>
    </div>
  );
}
