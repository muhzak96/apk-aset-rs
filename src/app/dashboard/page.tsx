"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell
} from "recharts";
import {
  Monitor, Package, AlertTriangle, CheckCircle2,
  Clock, TrendingUp, Bell, ChevronRight, Activity,
  Cpu, Wrench, ShoppingCart, User, Calendar
} from "lucide-react";

const monthlyData = [
  { bulan: "Agu", asset: 12, kerusakan: 4, pengadaan: 3 },
  { bulan: "Sep", asset: 15, kerusakan: 6, pengadaan: 5 },
  { bulan: "Okt", asset: 18, kerusakan: 3, pengadaan: 7 },
  { bulan: "Nov", asset: 14, kerusakan: 8, pengadaan: 4 },
  { bulan: "Des", asset: 20, kerusakan: 5, pengadaan: 6 },
  { bulan: "Jan", asset: 22, kerusakan: 7, pengadaan: 9 },
];

const pieData = [
  { name: "Disetujui", value: 42, color: "#2d9b6f" },
  { name: "Pending", value: 18, color: "#fbbf24" },
  { name: "Ditolak", value: 7, color: "#ef4444" },
  { name: "Proses", value: 13, color: "#3b82f6" },
];

const recentActivities = [
  { id: "BA-001", type: "kerusakan", unit: "ICU", status: "pending", time: "2 jam lalu", title: "Kerusakan Monitor Pasien" },
  { id: "BA-002", type: "pengadaan", unit: "Radiologi", status: "approved", time: "5 jam lalu", title: "Pengadaan Printer Thermal" },
  { id: "BA-003", type: "kerusakan", unit: "UGD", status: "process", time: "1 hari lalu", title: "Kerusakan PC Workstation" },
  { id: "BA-004", type: "pengadaan", unit: "Lab", status: "approved", time: "2 hari lalu", title: "Pengadaan Laptop Admin" },
];

const statusConfig: Record<string, { label: string; bg: string; color: string }> = {
  pending: { label: "Menunggu", bg: "#fef3c7", color: "#92400e" },
  approved: { label: "Disetujui", bg: "#d1fae5", color: "#065f46" },
  rejected: { label: "Ditolak", bg: "#fee2e2", color: "#991b1b" },
  process: { label: "Diproses", bg: "#dbeafe", color: "#1e40af" },
};

const statsCards = [
  { label: "Total Asset", value: "348", icon: Monitor, color: "#2d9b6f", bg: "#e8f5ee", trend: "+12%" },
  { label: "Berita Acara", value: "80", icon: Package, color: "#3b82f6", bg: "#eff6ff", trend: "+8%" },
  { label: "Kerusakan", value: "25", icon: AlertTriangle, color: "#f59e0b", bg: "#fffbeb", trend: "-3%" },
  { label: "Selesai", value: "42", icon: CheckCircle2, color: "#10b981", bg: "#ecfdf5", trend: "+15%" },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"chart" | "pie">("chart");

  return (
    <div className="min-h-screen pb-20" style={{ background: "#f0fdf4" }}>
      {/* Header Banner */}
      <div
        className="px-5 pt-5 pb-16 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #145e3f 0%, #2d9b6f 100%)" }}
      >
        {/* Decorative circles */}
        <div className="absolute right-0 top-0 w-36 h-36 rounded-full opacity-10" style={{ background: "white", transform: "translate(40%, -40%)" }} />
        <div className="absolute left-0 bottom-0 w-24 h-24 rounded-full opacity-10" style={{ background: "white", transform: "translate(-40%, 40%)" }} />

        <div className="relative z-10 flex items-start justify-between mb-4">
          <div>
            <p className="text-xs font-medium mb-0.5" style={{ color: "#a7d9bb" }}>Senin, 14 April 2025</p>
            <h2 className="text-white font-bold text-lg leading-tight">Selamat Pagi,</h2>
            <h2 className="text-white font-bold text-lg leading-tight">Budi Santoso 👋</h2>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)", color: "white" }}>
                Admin IT
              </span>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)", color: "white" }}>
                RSUD Kota
              </span>
            </div>
          </div>
          <button className="relative w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <Bell size={20} color="white" />
            <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full text-white flex items-center justify-center font-bold" style={{ background: "#ef4444", fontSize: "9px" }}>3</span>
          </button>
        </div>

        {/* Quick stats bar */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl" style={{ background: "rgba(255,255,255,0.15)" }}>
            <Activity size={14} color="white" />
            <span className="text-xs font-medium text-white">12 Aktif Hari Ini</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl" style={{ background: "rgba(255,255,255,0.15)" }}>
            <Clock size={14} color="white" />
            <span className="text-xs font-medium text-white">5 Pending Review</span>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-10 relative z-10">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {statsCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-2xl p-4 shadow-sm card-hover"
                style={{ background: "white", border: "1px solid #f3f4f6" }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: card.bg }}>
                    <Icon size={20} style={{ color: card.color }} />
                  </div>
                  <span className="text-xs font-medium px-1.5 py-0.5 rounded-lg" style={{
                    background: card.trend.startsWith("+") ? "#d1fae5" : "#fee2e2",
                    color: card.trend.startsWith("+") ? "#065f46" : "#991b1b"
                  }}>
                    {card.trend}
                  </span>
                </div>
                <p className="text-2xl font-black" style={{ color: "#111827" }}>{card.value}</p>
                <p className="text-xs mt-0.5" style={{ color: "#6b7280" }}>{card.label}</p>
              </div>
            );
          })}
        </div>

        {/* Charts Card */}
        <div className="rounded-2xl p-4 mb-4 shadow-sm" style={{ background: "white", border: "1px solid #f3f4f6" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm" style={{ color: "#111827" }}>Statistik 6 Bulan Terakhir</h3>
              <p className="text-xs" style={{ color: "#6b7280" }}>Agustus 2024 - Januari 2025</p>
            </div>
            <div className="flex rounded-xl overflow-hidden border" style={{ borderColor: "#e5e7eb" }}>
              {[{ key: "chart", label: "Bar" }, { key: "pie", label: "Pie" }].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as "chart" | "pie")}
                  className="px-3 py-1 text-xs font-medium"
                  style={{
                    background: activeTab === tab.key ? "#2d9b6f" : "white",
                    color: activeTab === tab.key ? "white" : "#6b7280",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {activeTab === "chart" ? (
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={monthlyData} barSize={8} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="bulan" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "white", borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 11 }}
                />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="asset" name="Asset" fill="#2d9b6f" radius={[4, 4, 0, 0]} />
                <Bar dataKey="kerusakan" name="Kerusakan" fill="#fbbf24" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pengadaan" name="Pengadaan" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center gap-4">
              <ResponsiveContainer width="55%" height={160}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 flex flex-col gap-2">
                {pieData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                    <div>
                      <p className="text-xs font-medium" style={{ color: "#374151" }}>{item.name}</p>
                      <p className="text-xs" style={{ color: "#6b7280" }}>{item.value} BA</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Trend line chart */}
        <div className="rounded-2xl p-4 mb-4 shadow-sm" style={{ background: "white", border: "1px solid #f3f4f6" }}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-bold text-sm" style={{ color: "#111827" }}>Tren Pengajuan BA</h3>
              <p className="text-xs" style={{ color: "#6b7280" }}>Total berita acara per bulan</p>
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#2d9b6f" }}>
              <TrendingUp size={14} />
              +18%
            </span>
          </div>
          <ResponsiveContainer width="100%" height={100}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2d9b6f" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2d9b6f" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="bulan" tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
              <Area type="monotone" dataKey="kerusakan" stroke="#2d9b6f" strokeWidth={2} fill="url(#greenGrad)" name="Kerusakan" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Quick actions */}
        <div className="rounded-2xl p-4 mb-4 shadow-sm" style={{ background: "white", border: "1px solid #f3f4f6" }}>
          <h3 className="font-bold text-sm mb-3" style={{ color: "#111827" }}>Aksi Cepat</h3>
          <div className="grid grid-cols-4 gap-2">
            {[
              { icon: Wrench, label: "Form Kerusakan", color: "#f59e0b", bg: "#fffbeb" },
              { icon: ShoppingCart, label: "Form Pengadaan", color: "#3b82f6", bg: "#eff6ff" },
              { icon: Cpu, label: "Laporan Kendala", color: "#8b5cf6", bg: "#f5f3ff" },
              { icon: User, label: "User Baru", color: "#10b981", bg: "#ecfdf5" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.label} className="flex flex-col items-center gap-1.5 card-hover">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: item.bg }}>
                    <Icon size={22} style={{ color: item.color }} />
                  </div>
                  <span className="text-center leading-tight" style={{ fontSize: "9px", color: "#6b7280", fontWeight: 500 }}>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-2xl p-4 mb-4 shadow-sm" style={{ background: "white", border: "1px solid #f3f4f6" }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-sm" style={{ color: "#111827" }}>Aktivitas Terbaru</h3>
            <button className="flex items-center gap-0.5 text-xs font-semibold" style={{ color: "#2d9b6f" }}>
              Lihat Semua <ChevronRight size={14} />
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {recentActivities.map((activity) => {
              const status = statusConfig[activity.status];
              return (
                <div key={activity.id} className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center"
                    style={{ background: activity.type === "kerusakan" ? "#fffbeb" : "#eff6ff" }}
                  >
                    {activity.type === "kerusakan" ? (
                      <Wrench size={18} style={{ color: "#f59e0b" }} />
                    ) : (
                      <ShoppingCart size={18} style={{ color: "#3b82f6" }} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate" style={{ color: "#111827" }}>{activity.title}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs" style={{ color: "#9ca3af" }}>{activity.id}</span>
                      <span className="text-xs" style={{ color: "#9ca3af" }}>•</span>
                      <span className="text-xs" style={{ color: "#9ca3af" }}>{activity.unit}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: status.bg, color: status.color }}
                    >
                      {status.label}
                    </span>
                    <span className="text-xs" style={{ color: "#9ca3af", fontSize: "9px" }}>{activity.time}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pending Approvals Banner */}
        <div
          className="rounded-2xl p-4 mb-4 flex items-center gap-3"
          style={{ background: "linear-gradient(135deg, #1a7a52, #2d9b6f)" }}
        >
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255,255,255,0.2)" }}>
            <Calendar size={24} color="white" />
          </div>
          <div className="flex-1">
            <p className="text-white font-bold text-sm">5 Berita Acara</p>
            <p className="text-xs" style={{ color: "#a7d9bb" }}>Menunggu persetujuan Anda</p>
          </div>
          <button
            className="px-3 py-1.5 rounded-xl text-xs font-semibold"
            style={{ background: "white", color: "#2d9b6f" }}
          >
            Review
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
