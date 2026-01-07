import { useNavigate } from "react-router-dom";

export default function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100">
      <h1 className="text-4xl font-bold text-red-600 mb-2">403</h1>
      <p className="text-lg text-gray-700 mb-4">
        You are not authorized to access this page
      </p>

      <button
        onClick={() => navigate("/auth")}
        className="px-5 py-2 bg-blue-600 text-white rounded-lg"
      >
        Go to Login
      </button>
    </div>
  );
}
