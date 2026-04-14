"use client";

import TopBar from "@/components/TopBar";
import { useParams } from "next/navigation";
import { CheckCircle2, Clock, XCircle, AlertTriangle, Wrench, ShoppingCart, Building2, Calendar, User, MessageSquare } from "lucide-react";

const statusConfig: Record<string, { label: string; bg: string; color: string; icon: React.ReactNode; barColor: string }> = {
  pending: { label: "Menunggu Persetujuan", bg: "#fef3c7", color: "#92400e", icon: <Clock size={16} />, barColor: "#fbbf24" },
  approved: { label: "Disetujui", bg: "#d1fae5", color: "#065f46", icon: <CheckCircle2 size={16} />, barColor: "#2d9b6f" },
  rejected: { label: "Ditolak", bg: "#fee2e2", color: "#991b1b", icon: <XCircle size={16} />, barColor: "#ef4444" },
  process: { label: "Sedang Diproses", bg: "#dbeafe", color: "#1e40af", icon: <AlertTriangle size={16} />, barColor: "#3b82f6" },
};

const approvalSteps = [
  { label: "Diajukan", desc: "Form dikirim oleh petugas", done: true, time: "14 Jan 2025, 09:30" },
  { label: "Verifikasi IT", desc: "Diperiksa tim IT", done: true, time: "14 Jan 2025, 11:00" },
  { label: "Persetujuan Manajemen", desc: "Menunggu tanda tangan", done: false, time: null },
  { label: "Selesai", desc: "Proses selesai", done: false, time: null },
];

export default function BADetailPage() {
  const params = useParams();
  const id = params.id as string;

  const status = id.includes("001") || id.includes("005") ? "pending" :
    id.includes("002") || id.includes("004") || id.includes("007") ? "approved" :
    id.includes("003") || id.includes("006") ? "process" : "pending";

  const isKerusakan = id.toLowerCase().includes("k");
  const conf = statusConfig[status];

  return (
    <div className="min-h-screen pb-8" style={{ background: "#f0fdf4" }}>
      <TopBar title="Detail Berita Acara" showBack />

      <div className="px-4 pt-4 flex flex-col gap-4">
        {/* Status Banner */}
        <div
          className="p-4 rounded-2xl"
          style={{ background: conf.bg, border: `1.5px solid ${conf.barColor}40` }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: conf.barColor }}>
              <span style={{ color: "white" }}>{conf.icon}</span>
            </div>
            <div>
              <p className="font-bold text-sm" style={{ color: conf.color }}>{conf.label}</p>
              <p className="text-xs mt-0.5" style={{ color: conf.color, opacity: 0.7 }}>Nomor: {id}</p>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: isKerusakan ? "#fffbeb" : "#eff6ff" }}>
              {isKerusakan ? <Wrench size={16} style={{ color: "#f59e0b" }} /> : <ShoppingCart size={16} style={{ color: "#3b82f6" }} />}
            </div>
            <p className="font-bold text-sm" style={{ color: "#111827" }}>
              {isKerusakan ? "Kerusakan & Pengadaan" : "Pengadaan"}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {[
              { icon: <Calendar size={14} />, label: "Tanggal", value: "14 Januari 2025" },
              { icon: <Building2 size={14} />, label: "Unit Pengajuan", value: isKerusakan ? "ICU" : "Radiologi" },
              { icon: <User size={14} />, label: "Diajukan oleh", value: "Budi Santoso" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "#e8f5ee", color: "#2d9b6f" }}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs" style={{ color: "#9ca3af" }}>{item.label}</p>
                  <p className="text-sm font-semibold" style={{ color: "#111827" }}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detail Kerusakan (if applicable) */}
        {isKerusakan && (
          <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
            <div className="flex items-center gap-2 mb-3">
              <Wrench size={15} style={{ color: "#f59e0b" }} />
              <p className="font-bold text-sm" style={{ color: "#92400e" }}>Detail Kerusakan</p>
            </div>
            {[
              ["Jenis Perangkat", "Komputer / PC"],
              ["Kondisi", "Monitor tidak menyala, PC mati total setelah korsleting"],
              ["Penanganan", "Sudah dicek, kabel power diganti namun tetap tidak menyala"],
              ["Rekomendasi", "Ganti Perangkat"],
            ].map(([k, v]) => (
              <div key={k} className="mb-3">
                <p className="text-xs font-medium mb-0.5" style={{ color: "#9ca3af" }}>{k}</p>
                <p className="text-sm" style={{ color: "#374151" }}>{v}</p>
              </div>
            ))}
            <div className="flex gap-2 mt-3 pt-3 border-t" style={{ borderColor: "#f3f4f6" }}>
              <div className="w-20 h-16 rounded-xl flex items-center justify-center" style={{ background: "#fffbeb", border: "1px solid #fde68a" }}>
                <p style={{ fontSize: "9px", color: "#b45309", textAlign: "center" }}>foto_1.jpg</p>
              </div>
              <div className="w-20 h-16 rounded-xl flex items-center justify-center" style={{ background: "#fffbeb", border: "1px solid #fde68a" }}>
                <p style={{ fontSize: "9px", color: "#b45309", textAlign: "center" }}>foto_2.jpg</p>
              </div>
            </div>
          </div>
        )}

        {/* Detail Pengadaan */}
        <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
          <div className="flex items-center gap-2 mb-3">
            <ShoppingCart size={15} style={{ color: "#3b82f6" }} />
            <p className="font-bold text-sm" style={{ color: "#1e40af" }}>Detail Pengadaan</p>
          </div>
          {[
            ["Detail Kebutuhan", "Dibutuhkan 1 unit PC baru untuk penggantian workstation yang rusak"],
            ["Spesifikasi", "PC Desktop, Intel Core i5 Gen 12, RAM 16GB, SSD 512GB, Monitor 22\""],
            ["Jumlah", "1 Unit"],
          ].map(([k, v]) => (
            <div key={k} className="mb-3">
              <p className="text-xs font-medium mb-0.5" style={{ color: "#9ca3af" }}>{k}</p>
              <p className="text-sm" style={{ color: "#374151" }}>{v}</p>
            </div>
          ))}
        </div>

        {/* Approval Timeline */}
        <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
          <p className="font-bold text-sm mb-4" style={{ color: "#111827" }}>Alur Persetujuan</p>
          <div className="flex flex-col gap-0">
            {approvalSteps.map((step, i) => (
              <div key={step.label} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: step.done ? "#2d9b6f" : "#e5e7eb",
                      color: step.done ? "white" : "#9ca3af",
                    }}
                  >
                    {step.done ? <CheckCircle2 size={16} /> : <span className="text-xs font-bold">{i + 1}</span>}
                  </div>
                  {i < approvalSteps.length - 1 && (
                    <div className="w-0.5 flex-1 my-1" style={{ background: step.done ? "#2d9b6f" : "#e5e7eb", minHeight: 24 }} />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-semibold" style={{ color: step.done ? "#145e3f" : "#6b7280" }}>{step.label}</p>
                  <p className="text-xs" style={{ color: "#9ca3af" }}>{step.desc}</p>
                  {step.time && (
                    <p className="text-xs mt-0.5 font-medium" style={{ color: "#2d9b6f" }}>{step.time}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare size={15} style={{ color: "#2d9b6f" }} />
            <p className="font-bold text-sm" style={{ color: "#111827" }}>Komentar / Catatan</p>
          </div>
          <div className="p-3 rounded-xl" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
            <p className="text-xs font-semibold" style={{ color: "#145e3f" }}>Verifikator IT - Budi</p>
            <p className="text-xs mt-1" style={{ color: "#374151" }}>Sudah diverifikasi, kondisi kerusakan sesuai laporan. Direkomendasikan untuk penggantian.</p>
            <p className="text-xs mt-1" style={{ color: "#9ca3af" }}>14 Jan 2025, 11:00</p>
          </div>
        </div>

        {/* Action buttons */}
        {status === "pending" && (
          <div className="flex gap-3">
            <button
              className="flex-1 py-3 rounded-xl text-sm font-bold border"
              style={{ borderColor: "#ef4444", color: "#ef4444", background: "white" }}
            >
              Tolak
            </button>
            <button
              className="flex-1 py-3 rounded-xl text-sm font-bold text-white"
              style={{ background: "linear-gradient(135deg, #2d9b6f, #1a7a52)" }}
            >
              Setujui
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
