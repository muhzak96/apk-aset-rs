"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, User, Heart, Shield } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate login
    await new Promise((r) => setTimeout(r, 1200));

    if (username && password) {
      router.push("/dashboard");
    } else {
      setError("Username dan password tidak boleh kosong.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "linear-gradient(160deg, #1a7a52 0%, #2d9b6f 40%, #e8f5ee 100%)" }}>
      {/* Top decorative */}
      <div className="relative overflow-hidden pt-16 pb-10 px-6 text-center">
        {/* Decorative circles */}
        <div className="absolute top-0 left-0 w-40 h-40 rounded-full opacity-10" style={{ background: "white", transform: "translate(-50%, -50%)" }} />
        <div className="absolute top-10 right-0 w-24 h-24 rounded-full opacity-10" style={{ background: "white", transform: "translateX(50%)" }} />

        {/* Logo */}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl" style={{ background: "white" }}>
            <div className="relative">
              <Heart size={32} style={{ color: "#2d9b6f" }} fill="#2d9b6f" />
              <Shield size={16} style={{ color: "#1a7a52", position: "absolute", bottom: -4, right: -4 }} />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">SIMARS</h1>
            <p className="text-sm font-medium" style={{ color: "#a7d9bb" }}>Sistem Manajemen Aset Rumah Sakit</p>
          </div>
          <div className="mt-1 px-4 py-1 rounded-full text-xs font-medium" style={{ background: "rgba(255,255,255,0.15)", color: "white" }}>
            RS Umum Daerah
          </div>
        </div>
      </div>

      {/* Card Form */}
      <div className="flex-1 rounded-t-3xl px-6 pt-8 pb-10 shadow-2xl" style={{ background: "white" }}>
        <h2 className="text-xl font-bold mb-1" style={{ color: "#145e3f" }}>Selamat Datang</h2>
        <p className="text-sm mb-6" style={{ color: "#6b7280" }}>Masuk ke akun Anda untuk melanjutkan</p>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          {/* Username */}
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Username / NIP</label>
            <div className="relative">
              <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#9ca3af" }} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username atau NIP"
                className="w-full pl-10 pr-4 py-3 rounded-xl border text-sm"
                style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#9ca3af" }} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full pl-10 pr-12 py-3 rounded-xl border text-sm"
                style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: "#9ca3af" }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="px-4 py-2.5 rounded-xl text-xs font-medium" style={{ background: "#fee2e2", color: "#991b1b" }}>
              {error}
            </div>
          )}

          <div className="text-right">
            <button type="button" className="text-xs font-medium" style={{ color: "#2d9b6f" }}>
              Lupa Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl text-sm font-bold text-white shadow-lg active:scale-95 disabled:opacity-70 mt-2"
            style={{ background: loading ? "#86efac" : "linear-gradient(135deg, #2d9b6f, #1a7a52)" }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Masuk...
              </span>
            ) : "Masuk"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px" style={{ background: "#e5e7eb" }} />
          <span className="text-xs" style={{ color: "#9ca3af" }}>atau</span>
          <div className="flex-1 h-px" style={{ background: "#e5e7eb" }} />
        </div>

        {/* Help text */}
        <div className="text-center text-xs" style={{ color: "#6b7280" }}>
          Hubungi IT Support jika mengalami masalah login
        </div>
        <div className="text-center mt-1">
          <a href="tel:ext100" className="text-xs font-semibold" style={{ color: "#2d9b6f" }}>
            Ext. 100 / IT Help Desk
          </a>
        </div>
      </div>

      {/* Version footer */}
      <div className="text-center py-3 text-xs" style={{ color: "#9ca3af", background: "white" }}>
        SIMARS v1.0.0 &copy; 2025 IT Rumah Sakit
      </div>
    </div>
  );
}
