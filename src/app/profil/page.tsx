"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import TopBar from "@/components/TopBar";
import { useRouter } from "next/navigation";
import {
  User, Bell, Shield, LogOut, ChevronRight,
  FileText, Clock, CheckCircle2, XCircle,
  Star, Award, Settings, HelpCircle, Info,
  Edit2, Phone, Building2, Calendar
} from "lucide-react";

const pendingApprovals = [
  { id: "BA-K-2025-001", title: "Kerusakan Monitor ICU", unit: "ICU", time: "2 jam lalu", urgent: true },
  { id: "BA-P-2025-006", title: "Pengadaan Switch Lantai 3", unit: "IT", time: "1 hari lalu", urgent: false },
  { id: "BA-K-2025-008", title: "Kerusakan Laptop Farmasi", unit: "Farmasi", time: "2 hari lalu", urgent: false },
  { id: "BA-P-2025-009", title: "Pengadaan Scanner Kasir", unit: "Kasir", time: "3 hari lalu", urgent: false },
  { id: "BA-K-2025-010", title: "Kerusakan CCTV Lobby", unit: "Keamanan", time: "3 hari lalu", urgent: false },
];

const myStats = [
  { label: "Total Pengajuan", value: 24, color: "#2d9b6f", bg: "#e8f5ee" },
  { label: "Disetujui", value: 18, color: "#10b981", bg: "#ecfdf5" },
  { label: "Pending", value: 4, color: "#f59e0b", bg: "#fffbeb" },
  { label: "Ditolak", value: 2, color: "#ef4444", bg: "#fee2e2" },
];

export default function ProfilPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"profil" | "approval" | "notif">("profil");
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [notifSettings, setNotifSettings] = useState([true, true, true, false, false]);
  const [approvedIds, setApprovedIds] = useState<string[]>([]);
  const [rejectedIds, setRejectedIds] = useState<string[]>([]);

  const pendingList = pendingApprovals.filter(
    (a) => !approvedIds.includes(a.id) && !rejectedIds.includes(a.id)
  );

  return (
    <div className="min-h-screen pb-20" style={{ background: "#f0fdf4" }}>
      <TopBar title="Profil & Pengaturan" showNotif notifCount={pendingList.length} />

      {/* Profile Banner */}
      <div
        className="px-5 pt-5 pb-16 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #145e3f 0%, #2d9b6f 100%)" }}
      >
        <div className="absolute right-0 top-0 w-36 h-36 rounded-full opacity-10" style={{ background: "white", transform: "translate(40%,-40%)" }} />
        <div className="relative z-10 flex items-center gap-4">
          <div className="relative">
            <div
              className="w-16 h-16 rounded-3xl flex items-center justify-center text-2xl font-black"
              style={{ background: "rgba(255,255,255,0.2)", color: "white" }}
            >
              BS
            </div>
            <div
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: "#22c55e", border: "2px solid white" }}
            />
          </div>
          <div className="flex-1">
            <p className="text-white font-black text-lg">Budi Santoso</p>
            <p className="text-xs mt-0.5" style={{ color: "#a7d9bb" }}>Admin IT • RSUD Kota</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)", color: "white" }}>
                <Award size={10} />
                Level: Senior
              </span>
              <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)", color: "white" }}>
                <Star size={10} />
                4.9 Rating
              </span>
            </div>
          </div>
          <button className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.2)" }}>
            <Edit2 size={16} color="white" />
          </button>
        </div>
      </div>

      <div className="px-4 -mt-10 relative z-10">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {myStats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-3 flex flex-col items-center shadow-sm"
              style={{ background: "white", border: "1px solid #f3f4f6" }}
            >
              <p className="font-black text-xl" style={{ color: s.color }}>{s.value}</p>
              <p className="text-center leading-tight mt-0.5" style={{ fontSize: "9px", color: "#9ca3af" }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex rounded-2xl mb-4 overflow-hidden" style={{ background: "#e8f5ee" }}>
          {[
            { key: "profil", label: "Profil" },
            { key: "approval", label: `Approval (${pendingList.length})` },
            { key: "notif", label: "Notifikasi" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as "profil" | "approval" | "notif")}
              className="flex-1 py-2.5 text-xs font-bold rounded-2xl"
              style={{
                background: activeTab === tab.key ? "#2d9b6f" : "transparent",
                color: activeTab === tab.key ? "white" : "#6b7280",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* PROFIL TAB */}
        {activeTab === "profil" && (
          <div className="flex flex-col gap-3">
            {/* Info Card */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <p className="text-sm font-bold mb-3" style={{ color: "#111827" }}>Informasi Akun</p>
              {[
                { icon: <User size={14} />, label: "NIP", value: "198503152010011009" },
                { icon: <Building2 size={14} />, label: "Unit", value: "Teknologi Informasi" },
                { icon: <Phone size={14} />, label: "Ext. Telepon", value: "100" },
                { icon: <Calendar size={14} />, label: "Bergabung", value: "Maret 2018" },
                { icon: <Shield size={14} />, label: "Role", value: "Admin IT / Approver" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 py-2 border-b last:border-b-0" style={{ borderColor: "#f3f4f6" }}>
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "#e8f5ee", color: "#2d9b6f" }}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs" style={{ color: "#9ca3af" }}>{item.label}</p>
                    <p className="text-sm font-semibold" style={{ color: "#111827" }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Menu List */}
            <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              {[
                { icon: <FileText size={16} />, label: "Riwayat Pengajuan Saya", color: "#2d9b6f", bg: "#e8f5ee" },
                { icon: <Bell size={16} />, label: "Pengaturan Notifikasi", color: "#f59e0b", bg: "#fffbeb" },
                { icon: <Shield size={16} />, label: "Ubah Password", color: "#3b82f6", bg: "#eff6ff" },
                { icon: <Settings size={16} />, label: "Pengaturan Aplikasi", color: "#8b5cf6", bg: "#f5f3ff" },
                { icon: <HelpCircle size={16} />, label: "Bantuan & FAQ", color: "#06b6d4", bg: "#ecfeff" },
                { icon: <Info size={16} />, label: "Tentang Aplikasi", color: "#6b7280", bg: "#f3f4f6" },
              ].map((item, i) => (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-3 p-3.5 border-b last:border-b-0 card-hover"
                  style={{ borderColor: "#f3f4f6" }}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: item.bg, color: item.color }}>
                    {item.icon}
                  </div>
                  <span className="flex-1 text-sm font-medium text-left" style={{ color: "#374151" }}>{item.label}</span>
                  <ChevronRight size={16} style={{ color: "#d1d5db" }} />
                </button>
              ))}
            </div>

            {/* Logout */}
            <button
              onClick={() => router.push("/")}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold"
              style={{ background: "#fee2e2", color: "#ef4444", border: "1px solid #fecaca" }}
            >
              <LogOut size={18} />
              Keluar dari Akun
            </button>
          </div>
        )}

        {/* APPROVAL TAB */}
        {activeTab === "approval" && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-bold" style={{ color: "#111827" }}>Menunggu Persetujuan Anda</p>
              <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: "#fef3c7", color: "#92400e" }}>
                {pendingList.length} Pending
              </span>
            </div>

            {pendingList.length === 0 ? (
              <div className="flex flex-col items-center py-12 gap-3">
                <div className="w-16 h-16 rounded-3xl flex items-center justify-center" style={{ background: "#e8f5ee" }}>
                  <CheckCircle2 size={32} style={{ color: "#2d9b6f" }} />
                </div>
                <p className="text-sm font-semibold" style={{ color: "#6b7280" }}>Semua sudah diproses!</p>
                <p className="text-xs" style={{ color: "#9ca3af" }}>Tidak ada berita acara yang menunggu persetujuan</p>
              </div>
            ) : (
              pendingList.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl p-4 shadow-sm"
                  style={{ background: "white", border: `1.5px solid ${item.urgent ? "#fecaca" : "#f3f4f6"}` }}
                >
                  {item.urgent && (
                    <div className="flex items-center gap-1 mb-2 px-2 py-1 rounded-lg" style={{ background: "#fee2e2" }}>
                      <Clock size={12} style={{ color: "#ef4444" }} />
                      <p className="text-xs font-semibold" style={{ color: "#ef4444" }}>Mendesak - Harap segera ditinjau</p>
                    </div>
                  )}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-xs font-bold" style={{ color: "#2d9b6f" }}>{item.id}</p>
                      <p className="text-sm font-semibold mt-0.5" style={{ color: "#111827" }}>{item.title}</p>
                      <p className="text-xs mt-0.5" style={{ color: "#9ca3af" }}>{item.unit} • {item.time}</p>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: "#fef3c7", color: "#92400e" }}>
                      Pending
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setRejectedIds([...rejectedIds, item.id])}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold"
                      style={{ background: "#fee2e2", color: "#ef4444", border: "1px solid #fecaca" }}
                    >
                      <XCircle size={14} />
                      Tolak
                    </button>
                    <button
                      onClick={() => setApprovedIds([...approvedIds, item.id])}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white"
                      style={{ background: "linear-gradient(135deg, #2d9b6f, #1a7a52)" }}
                    >
                      <CheckCircle2 size={14} />
                      Setujui
                    </button>
                  </div>
                </div>
              ))
            )}

            {/* Recently processed */}
            {(approvedIds.length > 0 || rejectedIds.length > 0) && (
              <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
                <p className="text-sm font-bold mb-3" style={{ color: "#111827" }}>Baru Saja Diproses</p>
                {approvedIds.map((aid) => {
                  const item = pendingApprovals.find((a) => a.id === aid);
                  return item ? (
                    <div key={aid} className="flex items-center gap-2 py-2">
                      <CheckCircle2 size={16} style={{ color: "#2d9b6f" }} />
                      <p className="flex-1 text-xs" style={{ color: "#374151" }}>{item.title}</p>
                      <span className="text-xs font-semibold" style={{ color: "#2d9b6f" }}>Disetujui</span>
                    </div>
                  ) : null;
                })}
                {rejectedIds.map((rid) => {
                  const item = pendingApprovals.find((a) => a.id === rid);
                  return item ? (
                    <div key={rid} className="flex items-center gap-2 py-2">
                      <XCircle size={16} style={{ color: "#ef4444" }} />
                      <p className="flex-1 text-xs" style={{ color: "#374151" }}>{item.title}</p>
                      <span className="text-xs font-semibold" style={{ color: "#ef4444" }}>Ditolak</span>
                    </div>
                  ) : null;
                })}
              </div>
            )}
          </div>
        )}

        {/* NOTIFIKASI TAB */}
        {activeTab === "notif" && (
          <div className="flex flex-col gap-3">
            {/* Toggle */}
            <div className="rounded-2xl p-4 flex items-center justify-between" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "#e8f5ee" }}>
                  <Bell size={18} style={{ color: "#2d9b6f" }} />
                </div>
                <div>
                  <p className="text-sm font-bold" style={{ color: "#111827" }}>Push Notification</p>
                  <p className="text-xs" style={{ color: "#9ca3af" }}>Aktifkan notifikasi push</p>
                </div>
              </div>
              <button
                onClick={() => setNotifEnabled(!notifEnabled)}
                className="relative w-12 h-6 rounded-full transition-colors"
                style={{ background: notifEnabled ? "#2d9b6f" : "#e5e7eb" }}
              >
                <div
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform"
                  style={{ transform: `translateX(${notifEnabled ? "26px" : "2px"})` }}
                />
              </button>
            </div>

            {/* Notification list */}
            <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: "#f3f4f6" }}>
                <p className="text-sm font-bold" style={{ color: "#111827" }}>Notifikasi Terbaru</p>
                <button className="text-xs font-semibold" style={{ color: "#2d9b6f" }}>Tandai dibaca</button>
              </div>
              {[
                { title: "BA Disetujui", msg: "BA-P-2025-002 telah disetujui manajemen", time: "5 menit lalu", unread: true, icon: <CheckCircle2 size={16} />, color: "#2d9b6f", bg: "#e8f5ee" },
                { title: "BA Perlu Review", msg: "BA-K-2025-001 menunggu persetujuan Anda", time: "2 jam lalu", unread: true, icon: <Clock size={16} />, color: "#f59e0b", bg: "#fffbeb" },
                { title: "Kendala Diproses", msg: "Laporan FK-001 sedang diproses tim IT", time: "5 jam lalu", unread: false, icon: <FileText size={16} />, color: "#3b82f6", bg: "#eff6ff" },
                { title: "Update Master Selesai", msg: "Penambahan unit baru telah berhasil", time: "1 hari lalu", unread: false, icon: <CheckCircle2 size={16} />, color: "#2d9b6f", bg: "#e8f5ee" },
                { title: "BA Ditolak", msg: "BA-K-2025-005 ditolak: kurang dokumen", time: "2 hari lalu", unread: false, icon: <XCircle size={16} />, color: "#ef4444", bg: "#fee2e2" },
              ].map((notif, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 px-4 py-3 border-b last:border-b-0"
                  style={{ borderColor: "#f3f4f6", background: notif.unread ? "#fafffe" : "white" }}
                >
                  {notif.unread && (
                    <div className="absolute right-6 mt-1 w-2 h-2 rounded-full" style={{ background: "#2d9b6f" }} />
                  )}
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: notif.bg, color: notif.color }}>
                    {notif.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold" style={{ color: "#111827" }}>{notif.title}</p>
                      {notif.unread && <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#2d9b6f" }} />}
                    </div>
                    <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "#6b7280" }}>{notif.msg}</p>
                    <p className="text-xs mt-1" style={{ color: "#9ca3af", fontSize: "10px" }}>{notif.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Notif Settings */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <p className="text-sm font-bold mb-3" style={{ color: "#111827" }}>Pengaturan Notifikasi</p>
              {["BA disetujui / ditolak", "BA menunggu review Anda", "Update status formulir", "Pengingat deadline", "Info & pengumuman IT"].map((label, idx) => {
                const on = notifSettings[idx];
                return (
                  <div key={label} className="flex items-center justify-between py-2">
                    <p className="text-xs" style={{ color: "#374151" }}>{label}</p>
                    <button
                      onClick={() => {
                        const updated = [...notifSettings];
                        updated[idx] = !updated[idx];
                        setNotifSettings(updated);
                      }}
                      className="relative w-10 h-5 rounded-full transition-colors"
                      style={{ background: on ? "#2d9b6f" : "#e5e7eb" }}
                    >
                      <div
                        className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform"
                        style={{ transform: `translateX(${on ? "21px" : "2px"})` }}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
