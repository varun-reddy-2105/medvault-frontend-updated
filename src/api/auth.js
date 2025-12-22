import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axios";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Backend returns: { token, userId, role }
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      const authData = res.data;

      if (!authData?.token || !authData?.role) {
        alert("Invalid login response from server");
        return;
      }

      // ✅ SINGLE SOURCE OF TRUTH
      localStorage.setItem("user", JSON.stringify(authData));
      login(authData);

      // ✅ ROLE-BASED REDIRECT
      switch (authData.role) {
        case "ADMIN":
          navigate("/admin");
          break;
        case "DOCTOR":
          navigate("/doctor");
          break;
        case "PATIENT":
          navigate("/patient");
          break;
        default:
          alert("Unknown role: " + authData.role);
      }
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data || "Invalid credentials. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md space-y-4 w-96"
      >
        <h1 className="text-2xl font-bold text-slate-800 text-center">
          MedVault Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="border w-full p-3 rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="border w-full p-3 rounded-lg"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full p-3 mt-2 rounded-lg font-semibold ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 text-white"
          }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
