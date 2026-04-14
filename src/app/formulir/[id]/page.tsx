"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import { useParams, useRouter } from "next/navigation";
import {
  AlertCircle, UserPlus, RefreshCw, Unlock,
  ChevronDown, Camera, Upload, CheckCircle2,
  AlertTriangle, X, Wifi, Settings, Monitor, Database, MoreHorizontal
} from "lucide-react";

const formConfig: Record<string, {
  title: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  fields: Array<{ id: string; label: string; type: string; placeholder: string; required?: boolean; options?: string[] }>;
}> = {
  "laporan-kendala": {
    title: "Laporan Kendala",
    desc: "Laporkan masalah teknis yang Anda alami",
    icon: <AlertCircle size={22} />,
    color: "#ef4444",
    bg: "#fee2e2",
    fields: [
      { id: "unit", label: "Unit / Lokasi Kejadian", type: "select", placeholder: "Pilih unit", required: true, options: ["ICU", "UGD", "Radiologi", "Lab Klinik", "Farmasi", "Poliklinik", "OK", "Gizi", "Manajemen", "IT", "Kasir"] },
      { id: "jenis_kendala", label: "Jenis Kendala", type: "select", placeholder: "Pilih jenis", required: true, options: ["Komputer / PC tidak bisa menyala", "Jaringan / Internet terputus", "Printer tidak bisa print", "Sistem SIMRS error", "Email tidak bisa diakses", "CCTV tidak berfungsi", "Telepon mati", "Proyektor bermasalah", "Lainnya"] },
      { id: "prioritas", label: "Tingkat Prioritas", type: "select", placeholder: "Pilih prioritas", required: true, options: ["Kritis (sistem down / tidak bisa bekerja)", "Tinggi (sangat mengganggu pekerjaan)", "Normal (mengganggu sebagian pekerjaan)", "Rendah (bisa ditunda)"] },
      { id: "detail", label: "Deskripsi Kendala", type: "textarea", placeholder: "Jelaskan masalah secara detail...", required: true },
      { id: "perangkat", label: "Nama / ID Perangkat (jika ada)", type: "text", placeholder: "Contoh: PC-ICU-01, Printer Lab" },
      { id: "foto", label: "Foto Bukti (opsional)", type: "photo", placeholder: "" },
    ],
  },
  "permintaan-user-baru": {
    title: "Permintaan User Baru",
    desc: "Ajukan pembuatan akun sistem untuk pegawai baru",
    icon: <UserPlus size={22} />,
    color: "#8b5cf6",
    bg: "#f5f3ff",
    fields: [
      { id: "nama", label: "Nama Lengkap", type: "text", placeholder: "Masukkan nama lengkap pegawai", required: true },
      { id: "nip", label: "NIP / NIK", type: "text", placeholder: "Nomor induk pegawai", required: true },
      { id: "jabatan", label: "Jabatan", type: "text", placeholder: "Jabatan pegawai baru", required: true },
      { id: "unit", label: "Unit / Departemen", type: "select", placeholder: "Pilih unit", required: true, options: ["ICU", "UGD", "Radiologi", "Lab Klinik", "Farmasi", "Poliklinik", "OK", "Gizi", "Manajemen", "IT", "Kasir"] },
      { id: "sistem", label: "Akses Sistem yang Dibutuhkan", type: "select", placeholder: "Pilih sistem", required: true, options: ["SIMRS (Sistem Informasi RS)", "Email Rumah Sakit", "SIMARS (Asset)", "SIA (Keuangan)", "HRIS (Kepegawaian)", "Semua Sistem"] },
      { id: "tanggal_mulai", label: "Tanggal Mulai Bekerja", type: "date", placeholder: "", required: true },
      { id: "keterangan", label: "Keterangan Tambahan", type: "textarea", placeholder: "Keterangan jika ada" },
    ],
  },
  "update-master": {
    title: "Update Master Data",
    desc: "Ajukan perubahan data master pada sistem",
    icon: <RefreshCw size={22} />,
    color: "#f59e0b",
    bg: "#fffbeb",
    fields: [
      { id: "jenis_update", label: "Jenis Update", type: "select", placeholder: "Pilih jenis update", required: true, options: ["Tambah Unit Baru", "Ubah Nama Unit", "Nonaktifkan Unit", "Tambah Perangkat", "Update Data Perangkat", "Lainnya"] },
      { id: "data_lama", label: "Data Lama (jika update)", type: "text", placeholder: "Data yang akan diubah" },
      { id: "data_baru", label: "Data Baru", type: "textarea", placeholder: "Masukkan data yang baru atau tambahan", required: true },
      { id: "alasan", label: "Alasan / Justifikasi", type: "textarea", placeholder: "Jelaskan alasan perubahan data", required: true },
      { id: "dokumen", label: "Dokumen Pendukung (opsional)", type: "photo", placeholder: "" },
    ],
  },
  "permintaan-open": {
    title: "Permintaan Open Akses",
    desc: "Ajukan pembukaan akses website, aplikasi, atau port",
    icon: <Unlock size={22} />,
    color: "#3b82f6",
    bg: "#eff6ff",
    fields: [
      { id: "jenis_akses", label: "Jenis Akses yang Diminta", type: "select", placeholder: "Pilih jenis", required: true, options: ["Buka blokir website", "Akses aplikasi eksternal", "Buka port jaringan", "VPN access", "Remote Desktop", "Lainnya"] },
      { id: "url_atau_detail", label: "URL / Detail Akses", type: "text", placeholder: "Masukkan URL atau detail akses yang diminta", required: true },
      { id: "unit", label: "Unit Pemohon", type: "select", placeholder: "Pilih unit", required: true, options: ["ICU", "UGD", "Radiologi", "Lab Klinik", "Farmasi", "Poliklinik", "OK", "Manajemen", "IT"] },
      { id: "alasan", label: "Alasan Kebutuhan", type: "textarea", placeholder: "Jelaskan kegunaan akses ini untuk operasional", required: true },
      { id: "durasi", label: "Durasi Akses", type: "select", placeholder: "Pilih durasi", options: ["Sementara (1 minggu)", "Sementara (1 bulan)", "Permanen", "Lainnya"] },
    ],
  },
  "laporan-jaringan": {
    title: "Gangguan Jaringan",
    desc: "Laporkan masalah koneksi jaringan",
    icon: <Wifi size={22} />,
    color: "#06b6d4",
    bg: "#ecfeff",
    fields: [
      { id: "lokasi", label: "Lokasi Gangguan", type: "select", placeholder: "Pilih lokasi", required: true, options: ["Lantai 1", "Lantai 2", "Lantai 3", "Gedung ICU", "Gedung UGD", "Seluruh RS"] },
      { id: "jenis", label: "Jenis Gangguan", type: "select", placeholder: "Pilih jenis", required: true, options: ["Internet tidak bisa diakses", "Koneksi lambat", "WiFi tidak bisa terhubung", "IP conflict", "Semua jaringan mati"] },
      { id: "detail", label: "Detail Gangguan", type: "textarea", placeholder: "Deskripsikan gangguan yang dialami", required: true },
    ],
  },
  "konfigurasi": {
    title: "Permintaan Konfigurasi",
    desc: "Ajukan konfigurasi khusus perangkat atau sistem",
    icon: <Settings size={22} />,
    color: "#64748b",
    bg: "#f1f5f9",
    fields: [
      { id: "jenis", label: "Jenis Konfigurasi", type: "select", placeholder: "Pilih jenis", required: true, options: ["Konfigurasi PC / Laptop", "Instalasi Software", "Update Software", "Konfigurasi Printer", "Pengaturan Email", "Lainnya"] },
      { id: "detail", label: "Detail Permintaan", type: "textarea", placeholder: "Jelaskan konfigurasi yang dibutuhkan", required: true },
      { id: "perangkat", label: "Perangkat Target", type: "text", placeholder: "ID atau nama perangkat" },
    ],
  },
  "monitoring-pc": {
    title: "Monitoring Perangkat",
    desc: "Permintaan pengecekan kondisi perangkat",
    icon: <Monitor size={22} />,
    color: "#2d9b6f",
    bg: "#e8f5ee",
    fields: [
      { id: "unit", label: "Unit yang Dicek", type: "select", placeholder: "Pilih unit", required: true, options: ["ICU", "UGD", "Radiologi", "Lab Klinik", "Semua Unit"] },
      { id: "jenis_cek", label: "Jenis Monitoring", type: "select", placeholder: "Pilih jenis", required: true, options: ["Cek kondisi fisik semua PC", "Cek performa sistem", "Audit software", "Inventaris perangkat"] },
      { id: "keterangan", label: "Keterangan", type: "textarea", placeholder: "Keterangan tambahan" },
    ],
  },
  "backup-data": {
    title: "Permintaan Backup Data",
    desc: "Ajukan backup data penting departemen",
    icon: <Database size={22} />,
    color: "#10b981",
    bg: "#ecfdf5",
    fields: [
      { id: "unit", label: "Unit Pemohon", type: "select", placeholder: "Pilih unit", required: true, options: ["ICU", "UGD", "Radiologi", "Lab Klinik", "Farmasi", "Poliklinik", "Manajemen"] },
      { id: "jenis_data", label: "Jenis Data", type: "select", placeholder: "Pilih jenis data", required: true, options: ["Data pasien", "Data keuangan", "Dokumen administrasi", "Database sistem", "Lainnya"] },
      { id: "keterangan", label: "Detail Data yang Dibackup", type: "textarea", placeholder: "Jelaskan data yang perlu dibackup", required: true },
    ],
  },
  "lainnya": {
    title: "Formulir Lainnya",
    desc: "Pengajuan IT yang tidak ada di daftar formulir",
    icon: <MoreHorizontal size={22} />,
    color: "#9ca3af",
    bg: "#f9fafb",
    fields: [
      { id: "judul", label: "Judul Permintaan", type: "text", placeholder: "Masukkan judul permintaan", required: true },
      { id: "detail", label: "Detail Permintaan", type: "textarea", placeholder: "Jelaskan permintaan Anda secara detail", required: true },
      { id: "unit", label: "Unit Pemohon", type: "select", placeholder: "Pilih unit", required: true, options: ["ICU", "UGD", "Radiologi", "Lab Klinik", "Farmasi", "Manajemen", "IT"] },
      { id: "prioritas", label: "Prioritas", type: "select", placeholder: "Pilih prioritas", options: ["Kritis", "Tinggi", "Normal", "Rendah"] },
      { id: "foto", label: "Lampiran (opsional)", type: "photo", placeholder: "" },
    ],
  },
};

export default function FormulirDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const config = formConfig[id] || formConfig["lainnya"];
  const [values, setValues] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [showPicker, setShowPicker] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6" style={{ background: "#f0fdf4" }}>
        <div className="w-24 h-24 rounded-3xl flex items-center justify-center mb-6 shadow-lg" style={{ background: "linear-gradient(135deg, #2d9b6f, #145e3f)" }}>
          <CheckCircle2 size={48} color="white" />
        </div>
        <h2 className="text-xl font-black text-center mb-2" style={{ color: "#145e3f" }}>Berhasil Dikirim!</h2>
        <p className="text-sm text-center mb-6" style={{ color: "#6b7280" }}>
          {config.title} Anda telah berhasil diajukan. Tim IT akan segera merespons.
        </p>
        <div className="w-full p-4 rounded-2xl mb-6" style={{ background: "white", border: "1px solid #e5e7eb" }}>
          <div className="flex justify-between text-xs">
            <span style={{ color: "#6b7280" }}>Status</span>
            <span className="font-semibold px-2 py-0.5 rounded-full" style={{ background: "#fef3c7", color: "#92400e" }}>Menunggu Diproses</span>
          </div>
        </div>
        <button
          onClick={() => router.push("/formulir")}
          className="w-full py-3.5 rounded-xl text-sm font-bold text-white"
          style={{ background: "linear-gradient(135deg, #2d9b6f, #1a7a52)" }}
        >
          Kembali ke Formulir
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-8" style={{ background: "#f0fdf4" }}>
      <TopBar title={config.title} showBack />

      <div className="px-4 pt-4 flex flex-col gap-4">
        {/* Header card */}
        <div
          className="flex items-center gap-3 p-4 rounded-2xl"
          style={{ background: `linear-gradient(135deg, ${config.bg}, white)`, border: `1.5px solid ${config.color}30` }}
        >
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: config.color, color: "white" }}>
            {config.icon}
          </div>
          <div>
            <p className="font-bold text-sm" style={{ color: config.color }}>{config.title}</p>
            <p className="text-xs mt-0.5" style={{ color: "#6b7280" }}>{config.desc}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {config.fields.map((field) => (
            <div key={field.id} className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
              <label className="text-sm font-bold mb-2 block" style={{ color: "#111827" }}>
                {field.label}
                {field.required && <span style={{ color: "#ef4444" }}> *</span>}
              </label>

              {field.type === "text" && (
                <input
                  type="text"
                  value={values[field.id] || ""}
                  onChange={(e) => setValues({ ...values, [field.id]: e.target.value })}
                  placeholder={field.placeholder}
                  required={field.required}
                  className="w-full px-3 py-2.5 rounded-xl border text-sm"
                  style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
                />
              )}

              {field.type === "date" && (
                <input
                  type="date"
                  value={values[field.id] || ""}
                  onChange={(e) => setValues({ ...values, [field.id]: e.target.value })}
                  required={field.required}
                  className="w-full px-3 py-2.5 rounded-xl border text-sm"
                  style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
                />
              )}

              {field.type === "textarea" && (
                <textarea
                  value={values[field.id] || ""}
                  onChange={(e) => setValues({ ...values, [field.id]: e.target.value })}
                  placeholder={field.placeholder}
                  required={field.required}
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-xl border text-sm resize-none"
                  style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
                />
              )}

              {field.type === "select" && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowPicker(field.id)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-sm text-left"
                    style={{ borderColor: "#e5e7eb", background: "#f9fafb" }}
                  >
                    <span style={{ color: values[field.id] ? "#111827" : "#9ca3af" }}>
                      {values[field.id] || field.placeholder}
                    </span>
                    <ChevronDown size={16} style={{ color: "#9ca3af" }} />
                  </button>

                  {showPicker === field.id && (
                    <div
                      className="fixed inset-0 z-50 flex items-end justify-center"
                      style={{ background: "rgba(0,0,0,0.4)" }}
                      onClick={() => setShowPicker(null)}
                    >
                      <div
                        className="w-full max-w-[430px] rounded-t-3xl pb-6 max-h-[60vh] overflow-y-auto"
                        style={{ background: "white" }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="sticky top-0 flex items-center justify-between px-4 py-4" style={{ background: "white", borderBottom: "1px solid #e5e7eb" }}>
                          <p className="font-bold" style={{ color: "#111827" }}>{field.label}</p>
                          <button type="button" onClick={() => setShowPicker(null)}>
                            <X size={20} style={{ color: "#6b7280" }} />
                          </button>
                        </div>
                        <div className="px-4 pt-3">
                          {field.options?.map((opt) => (
                            <button
                              type="button"
                              key={opt}
                              onClick={() => { setValues({ ...values, [field.id]: opt }); setShowPicker(null); }}
                              className="w-full text-left px-3 py-3 rounded-xl mb-1.5 text-sm font-medium"
                              style={{
                                background: values[field.id] === opt ? "#e8f5ee" : "#f9fafb",
                                color: values[field.id] === opt ? "#145e3f" : "#374151",
                                border: `1px solid ${values[field.id] === opt ? "#86efac" : "#f3f4f6"}`,
                              }}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              {field.type === "photo" && (
                <div>
                  <div className="grid grid-cols-3 gap-2 mb-2">
                    {photos.map((p, i) => (
                      <div key={i} className="relative aspect-square rounded-xl" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <Camera size={18} style={{ color: "#2d9b6f" }} />
                          <p style={{ fontSize: "9px", color: "#6b7280", marginTop: 2 }}>{p}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPhotos(photos.filter((_, idx) => idx !== i))}
                          className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center"
                          style={{ background: "#ef4444" }}
                        >
                          <X size={10} color="white" />
                        </button>
                      </div>
                    ))}
                    {photos.length < 3 && (
                      <button
                        type="button"
                        onClick={() => setPhotos([...photos, `foto_${photos.length + 1}.jpg`])}
                        className="aspect-square rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-1"
                        style={{ borderColor: "#86efac", background: "#f0fdf4" }}
                      >
                        <Upload size={18} style={{ color: "#2d9b6f" }} />
                        <span style={{ fontSize: "9px", color: "#2d9b6f" }}>Upload</span>
                      </button>
                    )}
                  </div>
                  <p className="text-xs" style={{ color: "#9ca3af" }}>Maks 3 foto, format JPG/PNG</p>
                </div>
              )}
            </div>
          ))}

          {/* Warning */}
          <div className="flex gap-2 p-3 rounded-xl" style={{ background: "#fef3c7", border: "1px solid #fde68a" }}>
            <AlertTriangle size={15} style={{ color: "#f59e0b", flexShrink: 0, marginTop: 1 }} />
            <p className="text-xs" style={{ color: "#92400e" }}>
              Formulir akan diproses oleh tim IT. Anda akan mendapat notifikasi perkembangan via aplikasi.
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl text-sm font-bold text-white shadow-lg"
            style={{ background: `linear-gradient(135deg, ${config.color}, ${config.color}cc)` }}
          >
            Kirim {config.title}
          </button>
        </form>
      </div>
    </div>
  );
}
