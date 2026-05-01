import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ ADD
import adminApi from "../api/adminApi";
import { useAdminAuth } from "../context/AdminAuthContext";

const Login = () => {
  const { login } = useAdminAuth();
  const navigate = useNavigate(); // ✅ ADD

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await adminApi.post("/api/admin/login", form);

      // ✅ save token
      login(res.data.token);

      // ✅ IMPORTANT: redirect to dashboard
      navigate("/admin", { replace: true });

    } catch (err) {
      console.log("LOGIN ERROR", err);
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A1931]">
      <div className="w-full max-w-md bg-[#102542] rounded-xl shadow-xl p-8">
        <h2 className="text-2xl font-semibold text-white mb-6 text-center">
          Admin Login
        </h2>

        {error && (
          <p className="mb-4 text-sm text-red-400 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Admin Email"
            className="w-full px-4 py-3 rounded-lg bg-[#0A1931] text-white border border-[#1E3A5F] focus:outline-none focus:border-[#4DA3FF]"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-lg bg-[#0A1931] text-white border border-[#1E3A5F] focus:outline-none focus:border-[#4DA3FF]"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-[#4DA3FF] to-[#2563EB] text-white font-medium hover:opacity-90 transition"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
