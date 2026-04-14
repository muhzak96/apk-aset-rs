"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import { useRouter } from "next/navigation";
import {
  Camera, Upload, ChevronDown, CheckCircle2,
  AlertTriangle, Info, Wrench, ShoppingCart,
  Calendar, Building2, Cpu, FileText, X
} from "lucide-react";

const departments = [
  "ICU", "UGD", "Radiologi", "Lab Klinik", "Farmasi", "Rawat Inap Lt.1",
  "Rawat Inap Lt.2", "Rawat Inap Lt.3", "Poliklinik", "OK / Kamar Operasi",
  "Gizi", "Manajemen", "IT", "Kasir / Keuangan", "SDM", "Rekam Medis"
];

const jenisPrangkat = [
  "Komputer / PC", "Laptop", "Printer", "Monitor", "Proyektor",
  "UPS", "Switch / Hub", "Router", "Server", "Scanner", "CCTV",
  "Telepon / PABX", "Perangkat Medis", "Lainnya"
];

const rekomendasi = [
  { value: "ganti_perangkat", label: "Ganti Perangkat", icon: "🔄" },
  { value: "service_external", label: "Service External", icon: "🔧" },
  { value: "lain_lain", label: "Lain-lain", icon: "📝" },
];

interface FormSection {
  step: number;
  label: string;
  icon: React.ReactNode;
}

const sections: FormSection[] = [
  { step: 1, label: "Data Kerusakan", icon: <Wrench size={14} /> },
  { step: 2, label: "Data Pengadaan", icon: <ShoppingCart size={14} /> },
  { step: 3, label: "Review & Kirim", icon: <CheckCircle2 size={14} /> },
];

export default function FormKerusakanPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Form Kerusakan fields
  const [nomorBA, setNomorBA] = useState("BA-K-2025-042");
  const [tanggal, setTanggal] = useState(new Date().toISOString().split("T")[0]);
  const [unit, setUnit] = useState("");
  const [jenisPerangkat, setJenisPerangkat] = useState("");
  const [detailKerusakan, setDetailKerusakan] = useState("");
  const [penanganan, setPenanganan] = useState("");
  const [rekomendasiVal, setRekomendasiVal] = useState("");
  const [keteranganKerusakan, setKeteranganKerusakan] = useState("");
  const [fotoKerusakan, setFotoKerusakan] = useState<string[]>([]);

  // Form Pengadaan fields (linked)
  const [detailKebutuhan, setDetailKebutuhan] = useState("");
  const [spesifikasi, setSpesifikasi] = useState("");
  const [jumlahKebutuhan, setJumlahKebutuhan] = useState("");
  const [keteranganPengadaan, setKeteranganPengadaan] = useState("");
  const [fotoPerangkat, setFotoPerangkat] = useState<string[]>([]);

  const [showUnitPicker, setShowUnitPicker] = useState(false);
  const [showJenisPicker, setShowJenisPicker] = useState(false);

  const handleFotoKerusakanUpload = () => {
    setFotoKerusakan([...fotoKerusakan, `foto_kerusakan_${fotoKerusakan.length + 1}.jpg`]);
  };

  const handleFotoPengadaanUpload = () => {
    setFotoPerangkat([...fotoPerangkat, `foto_perangkat_${fotoPerangkat.length + 1}.jpg`]);
  };

  const handleSubmit = async () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6" style={{ background: "#f0fdf4" }}>
        <div
          className="w-24 h-24 rounded-3xl flex items-center justify-center mb-6 shadow-lg"
          style={{ background: "linear-gradient(135deg, #2d9b6f, #1a7a52)" }}
        >
          <CheckCircle2 size={48} color="white" />
        </div>
        <h2 className="text-xl font-black text-center mb-2" style={{ color: "#145e3f" }}>Berhasil Dikirim!</h2>
        <p className="text-sm text-center mb-1" style={{ color: "#6b7280" }}>Berita acara Anda telah berhasil diajukan</p>
        <p className="text-xs font-bold mb-6" style={{ color: "#2d9b6f" }}>{nomorBA}</p>
        <div className="w-full p-4 rounded-2xl mb-6" style={{ background: "white", border: "1px solid #e5e7eb" }}>
          <div className="flex justify-between text-xs mb-2">
            <span style={{ color: "#6b7280" }}>Status</span>
            <span className="font-semibold px-2 py-0.5 rounded-full" style={{ background: "#fef3c7", color: "#92400e" }}>Menunggu Persetujuan</span>
          </div>
          <div className="flex justify-between text-xs mb-2">
            <span style={{ color: "#6b7280" }}>Unit</span>
            <span className="font-semibold" style={{ color: "#111827" }}>{unit}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span style={{ color: "#6b7280" }}>Tanggal</span>
            <span className="font-semibold" style={{ color: "#111827" }}>{tanggal}</span>
          </div>
        </div>
        <button
          onClick={() => router.push("/berita-acara")}
          className="w-full py-3.5 rounded-xl text-sm font-bold text-white"
          style={{ background: "linear-gradient(135deg, #2d9b6f, #1a7a52)" }}
        >
          Kembali ke Daftar BA
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-8" style={{ background: "#f0fdf4" }}>
      <TopBar title="Form Kerusakan & Pengadaan" showBack />

      {/* Step Indicator */}
      <div className="px-4 py-4">
        <div className="flex items-center">
          {sections.map((section, i) => (
            <div key={section.step} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs"
                  style={{
                    background: currentStep >= section.step ? "#2d9b6f" : "#e5e7eb",
                    color: currentStep >= section.step ? "white" : "#9ca3af",
                  }}
                >
                  {currentStep > section.step ? <CheckCircle2 size={16} color="white" /> : section.step}
                </div>
                <span className="text-xs mt-1 font-medium" style={{ color: currentStep >= section.step ? "#2d9b6f" : "#9ca3af", fontSize: "9px" }}>
                  {section.label}
                </span>
              </div>
              {i < sections.length - 1 && (
                <div className="flex-1 h-0.5 mx-1 mb-4" style={{ background: currentStep > section.step ? "#2d9b6f" : "#e5e7eb" }} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 flex flex-col gap-4">
        {/* STEP 1: Kerusakan */}
        {currentStep === 1 && (
          <>
            {/* Header */}
            <div className="flex items-center gap-3 p-4 rounded-2xl" style={{ background: "linear-gradient(135deg, #fffbeb, #fef3c7)", border: "1px solid #fde68a" }}>
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "#f59e0b" }}>
                <Wrench size={20} color="white" />
              </div>
              <div>
                <p className="font-bold text-sm" style={{ color: "#92400e" }}>Data Kerusakan</p>
                <p className="text-xs" style={{ color: "#b45309" }}>Isi detail kerusakan perangkat</p>
              </div>
            </div>

            {/* Nomor BA */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <div className="flex items-center gap-2 mb-3">
                <FileText size={16} style={{ color: "#2d9b6f" }} />
                <p className="text-sm font-bold" style={{ color: "#111827" }}>Nomor Berita Acara</p>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 px-3 py-2.5 rounded-xl text-xs font-mono font-semibold" style={{ background: "#e8f5ee", color: "#2d9b6f", border: "1px solid #bbf7d0" }}>
                  {nomorBA}
                </div>
                <div className="px-3 py-2.5 rounded-xl text-xs font-semibold" style={{ background: "#f0fdf4", color: "#6b7280", border: "1px solid #e5e7eb" }}>
                  Auto
                </div>
              </div>
            </div>

            {/* Tanggal */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: "#111827" }}>
                <Calendar size={16} style={{ color: "#2d9b6f" }} />
                Tanggal <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border text-sm"
                style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
              />
            </div>

            {/* Unit */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: "#111827" }}>
                <Building2 size={16} style={{ color: "#2d9b6f" }} />
                Unit Pengajuan <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <button
                onClick={() => setShowUnitPicker(true)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-sm text-left"
                style={{ borderColor: "#e5e7eb", background: "#f9fafb" }}
              >
                <span style={{ color: unit ? "#111827" : "#9ca3af" }}>{unit || "Pilih unit/departemen"}</span>
                <ChevronDown size={16} style={{ color: "#9ca3af" }} />
              </button>
            </div>

            {/* Jenis Perangkat */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: "#111827" }}>
                <Cpu size={16} style={{ color: "#2d9b6f" }} />
                Jenis Perangkat <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <button
                onClick={() => setShowJenisPicker(true)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-sm text-left"
                style={{ borderColor: "#e5e7eb", background: "#f9fafb" }}
              >
                <span style={{ color: jenisPerangkat ? "#111827" : "#9ca3af" }}>{jenisPerangkat || "Pilih jenis perangkat"}</span>
                <ChevronDown size={16} style={{ color: "#9ca3af" }} />
              </button>
            </div>

            {/* Detail Kerusakan */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: "#111827" }}>
                <AlertTriangle size={16} style={{ color: "#f59e0b" }} />
                Detail Kerusakan <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <textarea
                value={detailKerusakan}
                onChange={(e) => setDetailKerusakan(e.target.value)}
                placeholder="Jelaskan kerusakan secara detail (kondisi fisik, gejala, kapan terjadi, dll)"
                rows={4}
                className="w-full px-3 py-2.5 rounded-xl border text-sm resize-none"
                style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
              />
            </div>

            {/* Foto Kerusakan */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: "#111827" }}>
                <Camera size={16} style={{ color: "#2d9b6f" }} />
                Foto Detail Kerusakan
              </label>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {fotoKerusakan.map((foto, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden" style={{ background: "#e8f5ee", border: "1px solid #bbf7d0" }}>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <Camera size={20} style={{ color: "#2d9b6f" }} />
                      <p className="text-xs mt-1" style={{ color: "#6b7280", fontSize: "9px" }}>{foto}</p>
                    </div>
                    <button
                      onClick={() => setFotoKerusakan(fotoKerusakan.filter((_, idx) => idx !== i))}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: "#ef4444" }}
                    >
                      <X size={10} color="white" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={handleFotoKerusakanUpload}
                  className="aspect-square rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-1"
                  style={{ borderColor: "#86efac", background: "#f0fdf4" }}
                >
                  <Upload size={20} style={{ color: "#2d9b6f" }} />
                  <span className="text-xs" style={{ color: "#2d9b6f", fontSize: "9px" }}>Upload</span>
                </button>
              </div>
              <p className="text-xs" style={{ color: "#9ca3af" }}>Format: JPG, PNG. Maks 5MB per foto. Maks 5 foto.</p>
            </div>

            {/* Penanganan */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: "#111827" }}>
                <Info size={16} style={{ color: "#2d9b6f" }} />
                Penanganan yang Sudah Dilakukan
              </label>
              <textarea
                value={penanganan}
                onChange={(e) => setPenanganan(e.target.value)}
                placeholder="Tuliskan penanganan awal yang sudah dilakukan (opsional)"
                rows={3}
                className="w-full px-3 py-2.5 rounded-xl border text-sm resize-none"
                style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
              />
            </div>

            {/* Rekomendasi */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: "#111827" }}>
                <CheckCircle2 size={16} style={{ color: "#2d9b6f" }} />
                Rekomendasi <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <div className="flex flex-col gap-2">
                {rekomendasi.map((r) => (
                  <button
                    key={r.value}
                    onClick={() => setRekomendasiVal(r.value)}
                    className="flex items-center gap-3 p-3 rounded-xl text-left"
                    style={{
                      background: rekomendasiVal === r.value ? "#e8f5ee" : "#f9fafb",
                      border: `1.5px solid ${rekomendasiVal === r.value ? "#2d9b6f" : "#e5e7eb"}`,
                    }}
                  >
                    <span className="text-lg">{r.icon}</span>
                    <span className="text-sm font-medium" style={{ color: rekomendasiVal === r.value ? "#145e3f" : "#374151" }}>
                      {r.label}
                    </span>
                    {rekomendasiVal === r.value && (
                      <CheckCircle2 size={18} style={{ color: "#2d9b6f", marginLeft: "auto" }} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Keterangan */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: "#111827" }}>
                <FileText size={16} style={{ color: "#2d9b6f" }} />
                Keterangan Tambahan
              </label>
              <textarea
                value={keteranganKerusakan}
                onChange={(e) => setKeteranganKerusakan(e.target.value)}
                placeholder="Keterangan tambahan jika ada (opsional)"
                rows={3}
                className="w-full px-3 py-2.5 rounded-xl border text-sm resize-none"
                style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
              />
            </div>

            {/* Next button */}
            <button
              onClick={() => setCurrentStep(2)}
              className="w-full py-3.5 rounded-xl text-sm font-bold text-white"
              style={{ background: "linear-gradient(135deg, #2d9b6f, #1a7a52)" }}
            >
              Lanjut ke Form Pengadaan →
            </button>
          </>
        )}

        {/* STEP 2: Pengadaan */}
        {currentStep === 2 && (
          <>
            <div className="flex items-center gap-3 p-4 rounded-2xl" style={{ background: "linear-gradient(135deg, #eff6ff, #dbeafe)", border: "1px solid #93c5fd" }}>
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "#3b82f6" }}>
                <ShoppingCart size={20} color="white" />
              </div>
              <div>
                <p className="font-bold text-sm" style={{ color: "#1e40af" }}>Data Pengadaan</p>
                <p className="text-xs" style={{ color: "#1d4ed8" }}>Isi kebutuhan pengadaan perangkat</p>
              </div>
            </div>

            {/* Info linked BA */}
            <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "#e8f5ee", border: "1px solid #bbf7d0" }}>
              <Info size={14} style={{ color: "#2d9b6f" }} />
              <p className="text-xs" style={{ color: "#145e3f" }}>
                Nomor BA Pengadaan akan otomatis terhubung dengan <strong>{nomorBA}</strong>
              </p>
            </div>

            {/* Detail Kebutuhan */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="text-sm font-bold mb-3 block" style={{ color: "#111827" }}>
                Detail Kebutuhan <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <textarea
                value={detailKebutuhan}
                onChange={(e) => setDetailKebutuhan(e.target.value)}
                placeholder="Deskripsikan kebutuhan perangkat yang diajukan"
                rows={3}
                className="w-full px-3 py-2.5 rounded-xl border text-sm resize-none"
                style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
              />
            </div>

            {/* Spesifikasi */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="text-sm font-bold mb-3 block" style={{ color: "#111827" }}>
                Spesifikasi <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <textarea
                value={spesifikasi}
                onChange={(e) => setSpesifikasi(e.target.value)}
                placeholder="Masukkan spesifikasi teknis perangkat yang dibutuhkan (merek, tipe, kapasitas, dll)"
                rows={4}
                className="w-full px-3 py-2.5 rounded-xl border text-sm resize-none"
                style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
              />
            </div>

            {/* Foto Perangkat */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: "#111827" }}>
                <Camera size={16} style={{ color: "#3b82f6" }} />
                Foto Referensi Perangkat
              </label>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {fotoPerangkat.map((foto, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden" style={{ background: "#eff6ff", border: "1px solid #93c5fd" }}>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <Camera size={20} style={{ color: "#3b82f6" }} />
                      <p className="text-xs mt-1" style={{ color: "#6b7280", fontSize: "9px" }}>{foto}</p>
                    </div>
                    <button
                      onClick={() => setFotoPerangkat(fotoPerangkat.filter((_, idx) => idx !== i))}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: "#ef4444" }}
                    >
                      <X size={10} color="white" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={handleFotoPengadaanUpload}
                  className="aspect-square rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-1"
                  style={{ borderColor: "#93c5fd", background: "#eff6ff" }}
                >
                  <Upload size={20} style={{ color: "#3b82f6" }} />
                  <span className="text-xs" style={{ color: "#3b82f6", fontSize: "9px" }}>Upload</span>
                </button>
              </div>
            </div>

            {/* Jumlah */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="text-sm font-bold mb-3 block" style={{ color: "#111827" }}>
                Jumlah Kebutuhan <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setJumlahKebutuhan(String(Math.max(1, parseInt(jumlahKebutuhan || "1") - 1)))}
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg"
                  style={{ background: "#e8f5ee", color: "#2d9b6f" }}
                >
                  −
                </button>
                <input
                  type="number"
                  value={jumlahKebutuhan}
                  onChange={(e) => setJumlahKebutuhan(e.target.value)}
                  placeholder="0"
                  min={1}
                  className="flex-1 text-center px-3 py-2.5 rounded-xl border text-sm font-bold"
                  style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
                />
                <button
                  onClick={() => setJumlahKebutuhan(String(parseInt(jumlahKebutuhan || "0") + 1))}
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg"
                  style={{ background: "#e8f5ee", color: "#2d9b6f" }}
                >
                  +
                </button>
                <span className="text-sm font-medium" style={{ color: "#6b7280" }}>Unit</span>
              </div>
            </div>

            {/* Keterangan */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="text-sm font-bold mb-3 block" style={{ color: "#111827" }}>Keterangan</label>
              <textarea
                value={keteranganPengadaan}
                onChange={(e) => setKeteranganPengadaan(e.target.value)}
                placeholder="Keterangan tambahan (opsional)"
                rows={3}
                className="w-full px-3 py-2.5 rounded-xl border text-sm resize-none"
                style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex-1 py-3.5 rounded-xl text-sm font-bold border"
                style={{ borderColor: "#2d9b6f", color: "#2d9b6f", background: "white" }}
              >
                ← Kembali
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="flex-1 py-3.5 rounded-xl text-sm font-bold text-white"
                style={{ background: "linear-gradient(135deg, #2d9b6f, #1a7a52)" }}
              >
                Review →
              </button>
            </div>
          </>
        )}

        {/* STEP 3: Review */}
        {currentStep === 3 && (
          <>
            <div className="flex items-center gap-3 p-4 rounded-2xl" style={{ background: "linear-gradient(135deg, #e8f5ee, #d1fae5)", border: "1px solid #86efac" }}>
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "#2d9b6f" }}>
                <CheckCircle2 size={20} color="white" />
              </div>
              <div>
                <p className="font-bold text-sm" style={{ color: "#145e3f" }}>Review & Kirim</p>
                <p className="text-xs" style={{ color: "#2d9b6f" }}>Periksa kembali sebelum mengirim</p>
              </div>
            </div>

            {/* Summary Kerusakan */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={16} style={{ color: "#f59e0b" }} />
                <p className="font-bold text-sm" style={{ color: "#92400e" }}>Ringkasan Kerusakan</p>
              </div>
              {[
                ["Nomor BA", nomorBA],
                ["Tanggal", tanggal],
                ["Unit", unit || "-"],
                ["Jenis Perangkat", jenisPerangkat || "-"],
                ["Rekomendasi", rekomendasi.find(r => r.value === rekomendasiVal)?.label || "-"],
                ["Foto Kerusakan", `${fotoKerusakan.length} foto`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-1.5 border-b" style={{ borderColor: "#f3f4f6" }}>
                  <span className="text-xs" style={{ color: "#6b7280" }}>{k}</span>
                  <span className="text-xs font-semibold" style={{ color: "#111827", maxWidth: "55%", textAlign: "right" }}>{v}</span>
                </div>
              ))}
              <div className="mt-2">
                <p className="text-xs" style={{ color: "#6b7280" }}>Detail Kerusakan:</p>
                <p className="text-xs mt-1" style={{ color: "#374151" }}>{detailKerusakan || "-"}</p>
              </div>
            </div>

            {/* Summary Pengadaan */}
            <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <div className="flex items-center gap-2 mb-3">
                <ShoppingCart size={16} style={{ color: "#3b82f6" }} />
                <p className="font-bold text-sm" style={{ color: "#1e40af" }}>Ringkasan Pengadaan</p>
              </div>
              {[
                ["Detail Kebutuhan", detailKebutuhan || "-"],
                ["Spesifikasi", spesifikasi || "-"],
                ["Jumlah", jumlahKebutuhan ? `${jumlahKebutuhan} Unit` : "-"],
                ["Foto Perangkat", `${fotoPerangkat.length} foto`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-1.5 border-b" style={{ borderColor: "#f3f4f6" }}>
                  <span className="text-xs" style={{ color: "#6b7280" }}>{k}</span>
                  <span className="text-xs font-semibold" style={{ color: "#111827", maxWidth: "55%", textAlign: "right" }}>{v}</span>
                </div>
              ))}
            </div>

            {/* Approval info */}
            <div className="flex gap-2 p-3 rounded-xl" style={{ background: "#fef3c7", border: "1px solid #fde68a" }}>
              <AlertTriangle size={16} style={{ color: "#f59e0b", flexShrink: 0 }} />
              <p className="text-xs" style={{ color: "#92400e" }}>
                Berita acara akan dikirim untuk <strong>persetujuan manajemen</strong>. Anda akan mendapat notifikasi setelah diproses.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setCurrentStep(2)}
                className="flex-1 py-3.5 rounded-xl text-sm font-bold border"
                style={{ borderColor: "#2d9b6f", color: "#2d9b6f", background: "white" }}
              >
                ← Kembali
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-3.5 rounded-xl text-sm font-bold text-white"
                style={{ background: "linear-gradient(135deg, #2d9b6f, #1a7a52)" }}
              >
                Kirim BA
              </button>
            </div>
          </>
        )}
      </div>

      {/* Unit Picker Modal */}
      {showUnitPicker && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          style={{ background: "rgba(0,0,0,0.4)" }}
          onClick={() => setShowUnitPicker(false)}
        >
          <div
            className="w-full max-w-[430px] rounded-t-3xl pb-6 max-h-[70vh] overflow-y-auto"
            style={{ background: "white" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between px-4 py-4" style={{ background: "white", borderBottom: "1px solid #e5e7eb" }}>
              <p className="font-bold" style={{ color: "#111827" }}>Pilih Unit</p>
              <button onClick={() => setShowUnitPicker(false)}><X size={20} style={{ color: "#6b7280" }} /></button>
            </div>
            <div className="px-4 pt-3">
              {departments.map((d) => (
                <button
                  key={d}
                  onClick={() => { setUnit(d); setShowUnitPicker(false); }}
                  className="w-full text-left px-3 py-3 rounded-xl mb-1.5 text-sm font-medium"
                  style={{
                    background: unit === d ? "#e8f5ee" : "#f9fafb",
                    color: unit === d ? "#145e3f" : "#374151",
                    border: `1px solid ${unit === d ? "#86efac" : "#f3f4f6"}`,
                  }}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Jenis Perangkat Picker */}
      {showJenisPicker && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          style={{ background: "rgba(0,0,0,0.4)" }}
          onClick={() => setShowJenisPicker(false)}
        >
          <div
            className="w-full max-w-[430px] rounded-t-3xl pb-6 max-h-[70vh] overflow-y-auto"
            style={{ background: "white" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between px-4 py-4" style={{ background: "white", borderBottom: "1px solid #e5e7eb" }}>
              <p className="font-bold" style={{ color: "#111827" }}>Pilih Jenis Perangkat</p>
              <button onClick={() => setShowJenisPicker(false)}><X size={20} style={{ color: "#6b7280" }} /></button>
            </div>
            <div className="px-4 pt-3">
              {jenisPrangkat.map((j) => (
                <button
                  key={j}
                  onClick={() => { setJenisPerangkat(j); setShowJenisPicker(false); }}
                  className="w-full text-left px-3 py-3 rounded-xl mb-1.5 text-sm font-medium"
                  style={{
                    background: jenisPerangkat === j ? "#e8f5ee" : "#f9fafb",
                    color: jenisPerangkat === j ? "#145e3f" : "#374151",
                    border: `1px solid ${jenisPerangkat === j ? "#86efac" : "#f3f4f6"}`,
                  }}
                >
                  {j}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
