"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import TopBar from "@/components/TopBar";
import { useRouter } from "next/navigation";
import {
  AlertCircle, UserPlus, RefreshCw, Unlock,
  ChevronRight, Search, Clock, CheckCircle2,
  FileText, MoreHorizontal, Wifi, Settings,
  Monitor, Database, HelpCircle
} from "lucide-react";

const formulirMenu = [
  {
    id: "laporan-kendala",
    title: "Laporan Kendala",
    desc: "Laporkan kendala teknis sistem, jaringan, atau perangkat",
    icon: AlertCircle,
    color: "#ef4444",
    bg: "#fee2e2",
    tag: "IT Support",
    badge: 2,
  },
  {
    id: "permintaan-user-baru",
    title: "Permintaan User Baru",
    desc: "Pengajuan akun sistem untuk pegawai baru",
    icon: UserPlus,
    color: "#8b5cf6",
    bg: "#f5f3ff",
    tag: "Akun & Akses",
    badge: 0,
  },
  {
    id: "update-master",
    title: "Update Master Data",
    desc: "Permintaan perubahan data master sistem (unit, user, perangkat)",
    icon: RefreshCw,
    color: "#f59e0b",
    bg: "#fffbeb",
    tag: "Data Master",
    badge: 1,
  },
  {
    id: "permintaan-open",
    title: "Permintaan Open Akses",
    desc: "Pengajuan buka akses website, aplikasi, atau port jaringan",
    icon: Unlock,
    color: "#3b82f6",
    bg: "#eff6ff",
    tag: "Jaringan",
    badge: 0,
  },
  {
    id: "laporan-jaringan",
    title: "Laporan Gangguan Jaringan",
    desc: "Laporkan masalah koneksi internet atau intranet",
    icon: Wifi,
    color: "#06b6d4",
    bg: "#ecfeff",
    tag: "Jaringan",
    badge: 0,
  },
  {
    id: "konfigurasi",
    title: "Permintaan Konfigurasi",
    desc: "Pengajuan pengaturan khusus perangkat atau sistem",
    icon: Settings,
    color: "#64748b",
    bg: "#f1f5f9",
    tag: "Sistem",
    badge: 0,
  },
  {
    id: "monitoring-pc",
    title: "Monitoring Perangkat",
    desc: "Cek status dan kondisi perangkat di seluruh unit",
    icon: Monitor,
    color: "#2d9b6f",
    bg: "#e8f5ee",
    tag: "Asset",
    badge: 0,
  },
  {
    id: "backup-data",
    title: "Permintaan Backup Data",
    desc: "Ajukan backup data penting departemen",
    icon: Database,
    color: "#10b981",
    bg: "#ecfdf5",
    tag: "Data",
    badge: 0,
  },
  {
    id: "lainnya",
    title: "Formulir Lainnya",
    desc: "Pengajuan permintaan IT lainnya yang tidak ada di daftar",
    icon: MoreHorizontal,
    color: "#9ca3af",
    bg: "#f9fafb",
    tag: "Umum",
    badge: 0,
  },
];

const recentFormulir = [
  { id: "FK-001", title: "Laporan Kendala - PC Mati", status: "process", time: "2 jam lalu" },
  { id: "FK-002", title: "Permintaan User Baru - Ani Rahayu", status: "approved", time: "1 hari lalu" },
  { id: "FK-003", title: "Update Master - Tambah Unit Baru", status: "pending", time: "2 hari lalu" },
];

const statusConf: Record<string, { label: string; bg: string; color: string }> = {
  pending: { label: "Pending", bg: "#fef3c7", color: "#92400e" },
  approved: { label: "Selesai", bg: "#d1fae5", color: "#065f46" },
  process: { label: "Diproses", bg: "#dbeafe", color: "#1e40af" },
};

export default function FormulirPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");

  const categories = ["Semua", "IT Support", "Akun & Akses", "Jaringan", "Data Master", "Asset"];

  const filtered = formulirMenu.filter((f) => {
    const matchSearch = search === "" || f.title.toLowerCase().includes(search.toLowerCase()) || f.desc.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "Semua" || f.tag === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="min-h-screen pb-20" style={{ background: "#f0fdf4" }}>
      <TopBar title="Formulir" subtitle="Pengajuan & permintaan layanan IT" showNotif notifCount={3} />

      <div className="px-4 pt-4">
        {/* Banner */}
        <div
          className="rounded-2xl p-4 mb-4 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #145e3f, #2d9b6f)" }}
        >
          <div className="absolute right-0 top-0 w-28 h-28 rounded-full opacity-10" style={{ background: "white", transform: "translate(30%, -30%)" }} />
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255,255,255,0.2)" }}>
              <HelpCircle size={24} color="white" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Butuh Bantuan IT?</p>
              <p className="text-xs mt-0.5" style={{ color: "#a7d9bb" }}>Pilih formulir sesuai kebutuhan Anda. Tim IT akan merespons dalam 1x24 jam.</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#9ca3af" }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari formulir..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border text-xs"
            style={{ borderColor: "#e5e7eb", background: "white", color: "#111827" }}
          />
        </div>

        {/* Category chips */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold"
              style={{
                background: activeCategory === cat ? "#2d9b6f" : "white",
                color: activeCategory === cat ? "white" : "#6b7280",
                border: `1px solid ${activeCategory === cat ? "#2d9b6f" : "#e5e7eb"}`,
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Formulir Grid */}
        <div className="flex flex-col gap-3 mb-6">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => router.push(`/formulir/${item.id}`)}
                className="flex items-center gap-3 p-4 rounded-2xl text-left card-hover shadow-sm"
                style={{ background: "white", border: "1px solid #f3f4f6" }}
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: item.bg }}>
                  <Icon size={22} style={{ color: item.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold" style={{ color: "#111827" }}>{item.title}</p>
                    {item.badge > 0 && (
                      <span className="w-5 h-5 rounded-full flex items-center justify-center text-white font-bold" style={{ background: "#ef4444", fontSize: "10px" }}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "#9ca3af" }}>{item.desc}</p>
                  <span
                    className="inline-block text-xs font-semibold px-2 py-0.5 rounded-md mt-1.5"
                    style={{ background: item.bg, color: item.color }}
                  >
                    {item.tag}
                  </span>
                </div>
                <ChevronRight size={18} style={{ color: "#d1d5db", flexShrink: 0 }} />
              </button>
            );
          })}
        </div>

        {/* Recent Section */}
        <div className="rounded-2xl p-4 mb-4 shadow-sm" style={{ background: "white", border: "1px solid #f3f4f6" }}>
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111827" }}>Pengajuan Terakhir Saya</p>
            <button className="flex items-center gap-0.5 text-xs font-semibold" style={{ color: "#2d9b6f" }}>
              Semua <ChevronRight size={12} />
            </button>
          </div>
          {recentFormulir.map((item) => {
            const conf = statusConf[item.status];
            return (
              <div key={item.id} className="flex items-center gap-3 py-2 border-b last:border-b-0" style={{ borderColor: "#f3f4f6" }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#e8f5ee" }}>
                  <FileText size={14} style={{ color: "#2d9b6f" }} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold" style={{ color: "#111827" }}>{item.title}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Clock size={10} style={{ color: "#9ca3af" }} />
                    <span className="text-xs" style={{ color: "#9ca3af" }}>{item.time}</span>
                  </div>
                </div>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: conf.bg, color: conf.color }}
                >
                  {conf.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* SLA Info */}
        <div className="rounded-2xl p-4 mb-4" style={{ background: "linear-gradient(135deg, #f0fdf4, #e8f5ee)", border: "1px solid #bbf7d0" }}>
          <p className="font-bold text-sm mb-3" style={{ color: "#145e3f" }}>SLA Layanan IT</p>
          <div className="flex flex-col gap-2">
            {[
              { label: "Kendala Kritis (sistem down)", time: "< 2 jam", color: "#ef4444" },
              { label: "Kendala Normal", time: "< 4 jam", color: "#f59e0b" },
              { label: "Permintaan Akun / Update", time: "< 1 hari", color: "#2d9b6f" },
              { label: "Pengadaan / Lainnya", time: "< 3 hari", color: "#3b82f6" },
            ].map((sla) => (
              <div key={sla.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: sla.color }} />
                  <p className="text-xs" style={{ color: "#374151" }}>{sla.label}</p>
                </div>
                <span className="text-xs font-bold" style={{ color: sla.color }}>{sla.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="rounded-2xl p-4 mb-4 flex items-center gap-3" style={{ background: "white", border: "1px solid #f3f4f6" }}>
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "#e8f5ee" }}>
            <CheckCircle2 size={20} style={{ color: "#2d9b6f" }} />
          </div>
          <div>
            <p className="text-sm font-bold" style={{ color: "#111827" }}>IT Help Desk</p>
            <p className="text-xs" style={{ color: "#9ca3af" }}>Ext. 100 | Jam kerja: 07.00 - 21.00</p>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
