import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import bgImage from "../../assets/medical-login.jpg";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* ---------------- LOGIN ---------------- */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      const authData = {
        token: res.data.token,
        role: res.data.role,
        userId: res.data.userId,
      };

      login(authData);

      if (authData.role === "ADMIN") navigate("/admin");
      else if (authData.role === "DOCTOR") navigate("/doctor");
      else navigate("/patient");
    } catch {
      setError("Invalid email or password");
    }
  };

  /* ---------------- REGISTER (PATIENT ONLY) ---------------- */
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await api.post("/auth/register/patient", {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        age: Number(formData.age),
        gender: formData.gender,
      });

      alert("Registration successful. Please login.");
      setIsLogin(true);
    } catch {
      setError("Registration failed. Please check details.");
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-gray-50">
      <div className="hidden lg:flex w-1/2 items-center justify-center bg-blue-800">
        <img
          src={bgImage}
          alt="Medical"
          className="w-[90%] rounded-2xl shadow-xl"
        />
      </div>

      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">

          {/* Toggle */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            <button
              type="button"
              className={`flex-1 py-2 rounded-xl font-semibold ${
                isLogin ? "bg-blue-600 text-white" : "text-gray-600"
              }`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              type="button"
              className={`flex-1 py-2 rounded-xl font-semibold ${
                !isLogin ? "bg-blue-600 text-white" : "text-gray-600"
              }`}
              onClick={() => setIsLogin(false)}
            >
              Register (Patient)
            </button>
          </div>

          {error && (
            <p className="text-red-600 text-sm text-center mb-4">{error}</p>
          )}

          {/* LOGIN */}
          {isLogin ? (
            <form className="space-y-4" onSubmit={handleLogin}>
              <input
                name="email"
                type="email"
                placeholder="Email"
                required
                className="border w-full p-3 rounded-lg"
                onChange={handleChange}
              />
              <input
                name="password"
                type="password"
                placeholder="Password"
                required
                className="border w-full p-3 rounded-lg"
                onChange={handleChange}
              />

              <p
                onClick={() => navigate("/auth/forgot-password")}
                className="text-sm text-right text-blue-600 cursor-pointer hover:underline"
              >
                Forgot Password?
              </p>

              <button
                type="submit"
                className="w-full p-3 bg-blue-600 text-white rounded-lg font-semibold"
              >
                Login
              </button>
            </form>
          ) : (
            /* REGISTER */
            <form className="space-y-3" onSubmit={handleRegister}>
              <input name="fullName" placeholder="Full Name" required className="border w-full p-3 rounded-lg" onChange={handleChange} />
              <input name="email" type="email" placeholder="Email" required className="border w-full p-3 rounded-lg" onChange={handleChange} />
              <input name="phone" placeholder="Phone Number" required className="border w-full p-3 rounded-lg" onChange={handleChange} />
              <input name="age" type="number" placeholder="Age" required className="border w-full p-3 rounded-lg" onChange={handleChange} />

              <select name="gender" required className="border w-full p-3 rounded-lg" onChange={handleChange}>
                <option value="">Select Gender</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
              </select>

              <input name="password" type="password" placeholder="Password" required className="border w-full p-3 rounded-lg" onChange={handleChange} />
              <input name="confirmPassword" type="password" placeholder="Confirm Password" required className="border w-full p-3 rounded-lg" onChange={handleChange} />

              <button
                type="submit"
                className="w-full p-3 bg-green-600 text-white rounded-lg font-semibold"
              >
                Register Patient
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
