"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import TopBar from "@/components/TopBar";
import { useRouter } from "next/navigation";
import {
  Plus, Wrench, ShoppingCart, X, Search,
  ChevronRight, Filter, Clock, CheckCircle2,
  AlertTriangle, XCircle, FileText
} from "lucide-react";

const listBA = [
  { id: "BA-K-2025-001", type: "kerusakan", title: "Kerusakan Monitor Pasien ICU", unit: "ICU", date: "14 Jan 2025", status: "pending" },
  { id: "BA-P-2025-002", type: "pengadaan", title: "Pengadaan Printer Thermal Radiologi", unit: "Radiologi", date: "13 Jan 2025", status: "approved" },
  { id: "BA-K-2025-003", type: "kerusakan", title: "Kerusakan PC Workstation UGD", unit: "UGD", date: "12 Jan 2025", status: "process" },
  { id: "BA-P-2025-004", type: "pengadaan", title: "Pengadaan Laptop Admin Lab", unit: "Lab Klinik", date: "10 Jan 2025", status: "approved" },
  { id: "BA-K-2025-005", type: "kerusakan", title: "Kerusakan Proyektor Aula", unit: "Manajemen", date: "09 Jan 2025", status: "rejected" },
  { id: "BA-P-2025-006", type: "pengadaan", title: "Pengadaan Switch Network Lantai 3", unit: "IT", date: "07 Jan 2025", status: "pending" },
  { id: "BA-K-2025-007", type: "kerusakan", title: "Kerusakan Printer Kasir", unit: "Kasir", date: "05 Jan 2025", status: "approved" },
];

const statusConfig: Record<string, { label: string; bg: string; color: string; icon: React.ReactNode }> = {
  pending: { label: "Menunggu", bg: "#fef3c7", color: "#92400e", icon: <Clock size={10} /> },
  approved: { label: "Disetujui", bg: "#d1fae5", color: "#065f46", icon: <CheckCircle2 size={10} /> },
  rejected: { label: "Ditolak", bg: "#fee2e2", color: "#991b1b", icon: <XCircle size={10} /> },
  process: { label: "Diproses", bg: "#dbeafe", color: "#1e40af", icon: <AlertTriangle size={10} /> },
};

type FilterType = "semua" | "kerusakan" | "pengadaan";
type StatusFilter = "semua" | "pending" | "approved" | "rejected" | "process";

export default function BeritaAcaraPage() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [filterType, setFilterType] = useState<FilterType>("semua");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("semua");
  const [search, setSearch] = useState("");

  const filtered = listBA.filter((item) => {
    const matchType = filterType === "semua" || item.type === filterType;
    const matchStatus = statusFilter === "semua" || item.status === statusFilter;
    const matchSearch =
      search === "" ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.unit.toLowerCase().includes(search.toLowerCase());
    return matchType && matchStatus && matchSearch;
  });

  return (
    <div className="min-h-screen pb-20" style={{ background: "#f0fdf4" }}>
      <TopBar
        title="Berita Acara"
        subtitle="Manajemen pengajuan berita acara"
        showNotif
        notifCount={3}
      />

      <div className="px-4 pt-4">
        {/* Summary Cards */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {[
            { label: "Total", value: listBA.length, color: "#2d9b6f", bg: "#e8f5ee" },
            { label: "Pending", value: listBA.filter((b) => b.status === "pending").length, color: "#f59e0b", bg: "#fffbeb" },
            { label: "Disetujui", value: listBA.filter((b) => b.status === "approved").length, color: "#10b981", bg: "#ecfdf5" },
            { label: "Ditolak", value: listBA.filter((b) => b.status === "rejected").length, color: "#ef4444", bg: "#fee2e2" },
          ].map((card) => (
            <div
              key={card.label}
              className="flex-shrink-0 flex flex-col items-center px-4 py-3 rounded-2xl shadow-sm"
              style={{ background: "white", minWidth: 80, border: "1px solid #f3f4f6" }}
            >
              <p className="font-black text-xl" style={{ color: card.color }}>{card.value}</p>
              <p className="text-xs font-medium mt-0.5" style={{ color: "#6b7280" }}>{card.label}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#9ca3af" }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nomor BA, judul, atau unit..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border text-xs"
            style={{ borderColor: "#e5e7eb", background: "white", color: "#111827" }}
          />
        </div>

        {/* Type Filter */}
        <div className="flex gap-2 mb-2">
          <div className="flex gap-1.5 flex-1 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
            {(["semua", "kerusakan", "pengadaan"] as FilterType[]).map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className="flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold capitalize"
                style={{
                  background: filterType === t ? "#2d9b6f" : "white",
                  color: filterType === t ? "white" : "#6b7280",
                  border: `1px solid ${filterType === t ? "#2d9b6f" : "#e5e7eb"}`,
                }}
              >
                {t === "semua" ? "Semua" : t === "kerusakan" ? "Kerusakan" : "Pengadaan"}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold" style={{ background: "white", color: "#6b7280", border: "1px solid #e5e7eb" }}>
            <Filter size={12} />
            Filter
          </button>
        </div>

        {/* Status filter chips */}
        <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {(["semua", "pending", "approved", "process", "rejected"] as StatusFilter[]).map((s) => {
            const conf = s !== "semua" ? statusConfig[s] : null;
            return (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className="flex-shrink-0 px-2.5 py-1 rounded-lg text-xs font-medium capitalize"
                style={{
                  background: statusFilter === s ? (conf ? conf.bg : "#e8f5ee") : "#f9fafb",
                  color: statusFilter === s ? (conf ? conf.color : "#2d9b6f") : "#9ca3af",
                  border: `1px solid ${statusFilter === s ? (conf ? conf.color + "40" : "#2d9b6f40") : "#e5e7eb"}`,
                }}
              >
                {s === "semua" ? "Semua Status" : statusConfig[s].label}
              </button>
            );
          })}
        </div>

        {/* List */}
        <div className="flex flex-col gap-3">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12">
              <div className="w-16 h-16 rounded-3xl flex items-center justify-center" style={{ background: "#e8f5ee" }}>
                <FileText size={32} style={{ color: "#86efac" }} />
              </div>
              <p className="text-sm font-semibold" style={{ color: "#6b7280" }}>Tidak ada berita acara</p>
              <p className="text-xs text-center" style={{ color: "#9ca3af" }}>Coba ubah filter atau buat berita acara baru</p>
            </div>
          ) : (
            filtered.map((item) => {
              const status = statusConfig[item.status];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl p-4 shadow-sm card-hover cursor-pointer"
                  style={{ background: "white", border: "1px solid #f3f4f6" }}
                  onClick={() => router.push(`/berita-acara/${item.id}`)}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{ background: item.type === "kerusakan" ? "#fffbeb" : "#eff6ff" }}
                    >
                      {item.type === "kerusakan" ? (
                        <Wrench size={18} style={{ color: "#f59e0b" }} />
                      ) : (
                        <ShoppingCart size={18} style={{ color: "#3b82f6" }} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold" style={{ color: "#2d9b6f" }}>{item.id}</p>
                      <p className="text-sm font-semibold mt-0.5 leading-snug" style={{ color: "#111827" }}>{item.title}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-xs" style={{ color: "#9ca3af" }}>{item.unit}</span>
                        <span className="w-1 h-1 rounded-full" style={{ background: "#d1d5db" }} />
                        <span className="text-xs" style={{ color: "#9ca3af" }}>{item.date}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: status.bg, color: status.color }}
                      >
                        {status.icon}
                        {status.label}
                      </span>
                      <ChevronRight size={14} style={{ color: "#d1d5db" }} />
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t flex items-center gap-2" style={{ borderColor: "#f3f4f6" }}>
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-md capitalize"
                      style={{
                        background: item.type === "kerusakan" ? "#fffbeb" : "#eff6ff",
                        color: item.type === "kerusakan" ? "#92400e" : "#1e40af",
                      }}
                    >
                      {item.type === "kerusakan" ? "Kerusakan & Pengadaan" : "Pengadaan"}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* FAB + Button */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed z-40 flex items-center justify-center rounded-full shadow-xl pulse-green"
        style={{
          width: 60,
          height: 60,
          bottom: 88,
          right: "calc(50% - 215px + 16px)",
          background: "linear-gradient(135deg, #2d9b6f, #1a7a52)",
          boxShadow: "0 8px 24px rgba(45, 155, 111, 0.5)",
        }}
      >
        <Plus size={28} color="white" strokeWidth={2.5} />
      </button>

      {/* Modal Choose Form */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-full max-w-[430px] rounded-t-3xl p-6 pb-8 animate-fadeInUp"
            style={{ background: "white" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-base" style={{ color: "#111827" }}>Buat Berita Acara</h3>
                <p className="text-xs mt-0.5" style={{ color: "#6b7280" }}>Pilih jenis formulir pengajuan</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: "#f3f4f6" }}
              >
                <X size={16} style={{ color: "#6b7280" }} />
              </button>
            </div>

            {/* Option 1: Kerusakan + Pengadaan */}
            <button
              className="w-full p-4 rounded-2xl mb-3 text-left card-hover"
              style={{ background: "linear-gradient(135deg, #fffbeb, #fef3c7)", border: "1.5px solid #fde68a" }}
              onClick={() => {
                setShowModal(false);
                router.push("/berita-acara/form-kerusakan");
              }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "#f59e0b" }}>
                  <Wrench size={28} color="white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm" style={{ color: "#92400e" }}>Form Kerusakan & Pengadaan</p>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: "#b45309" }}>
                    Untuk melaporkan kerusakan perangkat sekaligus mengajukan pengadaan pengganti
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {["Nomor BA", "Detail Kerusakan", "Foto", "Rekomendasi", "Pengadaan"].map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-md" style={{ background: "#fde68a", color: "#92400e" }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </button>

            {/* Option 2: Pengadaan only */}
            <button
              className="w-full p-4 rounded-2xl text-left card-hover"
              style={{ background: "linear-gradient(135deg, #eff6ff, #dbeafe)", border: "1.5px solid #93c5fd" }}
              onClick={() => {
                setShowModal(false);
                router.push("/berita-acara/form-pengadaan");
              }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "#3b82f6" }}>
                  <ShoppingCart size={28} color="white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm" style={{ color: "#1e40af" }}>Form Pengadaan</p>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: "#1d4ed8" }}>
                    Untuk mengajukan pengadaan perangkat baru tanpa laporan kerusakan
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {["Nomor BA", "Spesifikasi", "Foto", "Jumlah", "Keterangan"].map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-md" style={{ background: "#bfdbfe", color: "#1e40af" }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
