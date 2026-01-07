import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { loginApi, registerPatientApi } from "../../services/authService";
import medicalImage from "../../assets/medical-login.jpg";

export default function AuthPage() {
  const { login } = useAuth();

  const [isRegister, setIsRegister] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (isRegister) {
        // REGISTER
        await registerPatientApi({
          email,
          password,
          fullName,
        });

        // After successful register → switch to login
        setIsRegister(false);
        setPassword("");
        setFullName("");
      } else {
        // LOGIN
        const res = await loginApi({ email, password });
        login(res.token, res.role);
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      {/* LEFT IMAGE */}
      <div className="hidden md:block relative">
        <img
          src={medicalImage}
          alt="Medical"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
          <h1 className="text-4xl font-bold">MedVault</h1>
          <p className="text-lg mt-2">Secure Medical Platform</p>
        </div>
      </div>

      {/* RIGHT AUTH CARD */}
      <div className="flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">

          <h2 className="text-2xl font-bold mb-2">
            {isRegister ? "Register" : "Login"}
          </h2>

          <p className="text-gray-500 mb-6">
            {isRegister
              ? "Create your patient account"
              : "Login to your account"}
          </p>

          {error && (
            <p className="text-red-500 text-sm mb-4">{error}</p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* FULL NAME ONLY FOR REGISTER */}
            {isRegister && (
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            )}

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
            >
              {isRegister ? "Register" : "Login"}
            </button>
          </form>

          {/* TOGGLE */}
          <p className="text-center text-sm text-gray-600 mt-6">
            {isRegister ? "Already have an account?" : "Don’t have an account?"}
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-blue-600 ml-1 hover:underline"
              type="button"
            >
              {isRegister ? "Login" : "Register"}
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}
