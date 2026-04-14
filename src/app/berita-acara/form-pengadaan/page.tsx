"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import { useRouter } from "next/navigation";
import {
  Camera, Upload, CheckCircle2,
  AlertTriangle, ShoppingCart, X, Info, FileText
} from "lucide-react";

export default function FormPengadaanPage() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);

  const [nomorBA] = useState("BA-P-2025-043");
  const [nomorBAKerusakan, setNomorBAKerusakan] = useState("");
  const [detailKebutuhan, setDetailKebutuhan] = useState("");
  const [spesifikasi, setSpesifikasi] = useState("");
  const [jumlahKebutuhan, setJumlahKebutuhan] = useState("1");
  const [keterangan, setKeterangan] = useState("");
  const [fotoPerangkat, setFotoPerangkat] = useState<string[]>([]);

  const handleFotoUpload = () => {
    setFotoPerangkat([...fotoPerangkat, `foto_${fotoPerangkat.length + 1}.jpg`]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6" style={{ background: "#f0fdf4" }}>
        <div
          className="w-24 h-24 rounded-3xl flex items-center justify-center mb-6 shadow-lg"
          style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}
        >
          <CheckCircle2 size={48} color="white" />
        </div>
        <h2 className="text-xl font-black text-center mb-2" style={{ color: "#1e40af" }}>Berhasil Dikirim!</h2>
        <p className="text-sm text-center mb-1" style={{ color: "#6b7280" }}>Form pengadaan Anda telah diajukan</p>
        <p className="text-xs font-bold mb-6" style={{ color: "#3b82f6" }}>{nomorBA}</p>
        <div className="w-full p-4 rounded-2xl mb-6" style={{ background: "white", border: "1px solid #e5e7eb" }}>
          <div className="flex justify-between text-xs mb-2">
            <span style={{ color: "#6b7280" }}>Status</span>
            <span className="font-semibold px-2 py-0.5 rounded-full" style={{ background: "#fef3c7", color: "#92400e" }}>Menunggu Persetujuan</span>
          </div>
          <div className="flex justify-between text-xs mb-2">
            <span style={{ color: "#6b7280" }}>Jumlah</span>
            <span className="font-semibold" style={{ color: "#111827" }}>{jumlahKebutuhan} Unit</span>
          </div>
        </div>
        <button
          onClick={() => router.push("/berita-acara")}
          className="w-full py-3.5 rounded-xl text-sm font-bold text-white"
          style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}
        >
          Kembali ke Daftar BA
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-8" style={{ background: "#f0fdf4" }}>
      <TopBar title="Form Pengadaan" showBack />

      <div className="px-4 pt-4 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 rounded-2xl" style={{ background: "linear-gradient(135deg, #eff6ff, #dbeafe)", border: "1px solid #93c5fd" }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "#3b82f6" }}>
            <ShoppingCart size={24} color="white" />
          </div>
          <div>
            <p className="font-bold" style={{ color: "#1e40af" }}>Form Pengadaan</p>
            <p className="text-xs" style={{ color: "#1d4ed8" }}>Pengajuan tanpa laporan kerusakan</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Nomor BA */}
          <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
            <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: "#111827" }}>
              <FileText size={16} style={{ color: "#3b82f6" }} />
              Nomor BA Pengadaan
            </label>
            <div className="flex gap-2">
              <div className="flex-1 px-3 py-2.5 rounded-xl text-xs font-mono font-semibold" style={{ background: "#eff6ff", color: "#3b82f6", border: "1px solid #93c5fd" }}>
                {nomorBA}
              </div>
              <div className="px-3 py-2.5 rounded-xl text-xs font-semibold" style={{ background: "#f0fdf4", color: "#6b7280", border: "1px solid #e5e7eb" }}>
                Auto
              </div>
            </div>
          </div>

          {/* Nomor BA Kerusakan (optional) */}
          <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
            <label className="flex items-center gap-2 text-sm font-bold mb-1" style={{ color: "#111827" }}>
              <FileText size={16} style={{ color: "#9ca3af" }} />
              Nomor BA dari Kerusakan
              <span className="text-xs font-normal" style={{ color: "#9ca3af" }}>(opsional)</span>
            </label>
            <p className="text-xs mb-3" style={{ color: "#9ca3af" }}>Isi jika pengadaan ini terkait dengan laporan kerusakan</p>
            <input
              type="text"
              value={nomorBAKerusakan}
              onChange={(e) => setNomorBAKerusakan(e.target.value)}
              placeholder="Contoh: BA-K-2025-001 (kosongkan jika tidak ada)"
              className="w-full px-3 py-2.5 rounded-xl border text-sm"
              style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
            />
            {nomorBAKerusakan && (
              <div className="flex items-center gap-1.5 mt-2 px-2 py-1.5 rounded-lg" style={{ background: "#e8f5ee" }}>
                <Info size={12} style={{ color: "#2d9b6f" }} />
                <p className="text-xs" style={{ color: "#145e3f" }}>Terhubung dengan: {nomorBAKerusakan}</p>
              </div>
            )}
          </div>

          {/* Detail Kebutuhan */}
          <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
            <label className="text-sm font-bold mb-1 block" style={{ color: "#111827" }}>
              Detail Kebutuhan <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <p className="text-xs mb-3" style={{ color: "#9ca3af" }}>Jelaskan kebutuhan perangkat yang akan diadakan</p>
            <textarea
              value={detailKebutuhan}
              onChange={(e) => setDetailKebutuhan(e.target.value)}
              placeholder="Contoh: Dibutuhkan 2 unit laptop untuk kebutuhan administrasi di Poliklinik..."
              rows={4}
              required
              className="w-full px-3 py-2.5 rounded-xl border text-sm resize-none"
              style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
            />
          </div>

          {/* Spesifikasi */}
          <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
            <label className="text-sm font-bold mb-1 block" style={{ color: "#111827" }}>
              Spesifikasi <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <p className="text-xs mb-3" style={{ color: "#9ca3af" }}>Tuliskan spesifikasi teknis perangkat</p>
            <textarea
              value={spesifikasi}
              onChange={(e) => setSpesifikasi(e.target.value)}
              placeholder="Contoh: Laptop, Processor Intel Core i5 Gen 12, RAM 8GB, SSD 512GB, OS Windows 11..."
              rows={4}
              required
              className="w-full px-3 py-2.5 rounded-xl border text-sm resize-none"
              style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
            />
          </div>

          {/* Foto Perangkat */}
          <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
            <label className="flex items-center gap-2 text-sm font-bold mb-1" style={{ color: "#111827" }}>
              <Camera size={16} style={{ color: "#3b82f6" }} />
              Foto Referensi Perangkat
            </label>
            <p className="text-xs mb-3" style={{ color: "#9ca3af" }}>Upload foto referensi atau gambar perangkat yang diinginkan</p>
            <div className="grid grid-cols-3 gap-2 mb-2">
              {fotoPerangkat.map((foto, i) => (
                <div
                  key={i}
                  className="relative aspect-square rounded-xl overflow-hidden"
                  style={{ background: "#eff6ff", border: "1px solid #93c5fd" }}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <Camera size={18} style={{ color: "#3b82f6" }} />
                    <p style={{ fontSize: "9px", color: "#6b7280", marginTop: 2 }}>{foto}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFotoPerangkat(fotoPerangkat.filter((_, idx) => idx !== i))}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ background: "#ef4444" }}
                  >
                    <X size={10} color="white" />
                  </button>
                </div>
              ))}
              {fotoPerangkat.length < 5 && (
                <button
                  type="button"
                  onClick={handleFotoUpload}
                  className="aspect-square rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-1"
                  style={{ borderColor: "#93c5fd", background: "#eff6ff" }}
                >
                  <Upload size={18} style={{ color: "#3b82f6" }} />
                  <span style={{ fontSize: "9px", color: "#3b82f6" }}>Upload</span>
                </button>
              )}
            </div>
            <p className="text-xs" style={{ color: "#9ca3af" }}>Format: JPG, PNG. Maks 5MB per foto. Maks 5 foto.</p>
          </div>

          {/* Jumlah */}
          <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
            <label className="text-sm font-bold mb-3 block" style={{ color: "#111827" }}>
              Jumlah Kebutuhan <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setJumlahKebutuhan(String(Math.max(1, parseInt(jumlahKebutuhan) - 1)))}
                className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl"
                style={{ background: "#eff6ff", color: "#3b82f6" }}
              >
                −
              </button>
              <input
                type="number"
                value={jumlahKebutuhan}
                onChange={(e) => setJumlahKebutuhan(e.target.value)}
                min={1}
                required
                className="flex-1 text-center px-3 py-3 rounded-xl border text-lg font-black"
                style={{ borderColor: "#93c5fd", background: "#f9fafb", color: "#111827" }}
              />
              <button
                type="button"
                onClick={() => setJumlahKebutuhan(String(parseInt(jumlahKebutuhan) + 1))}
                className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl"
                style={{ background: "#eff6ff", color: "#3b82f6" }}
              >
                +
              </button>
              <span className="text-sm font-semibold" style={{ color: "#6b7280" }}>Unit</span>
            </div>
          </div>

          {/* Keterangan */}
          <div className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #f3f4f6" }}>
            <label className="text-sm font-bold mb-1 block" style={{ color: "#111827" }}>
              Keterangan
              <span className="text-xs font-normal ml-1" style={{ color: "#9ca3af" }}>(opsional)</span>
            </label>
            <textarea
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              placeholder="Keterangan tambahan jika diperlukan"
              rows={3}
              className="w-full px-3 py-2.5 rounded-xl border text-sm resize-none"
              style={{ borderColor: "#e5e7eb", background: "#f9fafb", color: "#111827" }}
            />
          </div>

          {/* Approval warning */}
          <div className="flex gap-2 p-3 rounded-xl" style={{ background: "#fef3c7", border: "1px solid #fde68a" }}>
            <AlertTriangle size={16} style={{ color: "#f59e0b", flexShrink: 0, marginTop: 1 }} />
            <p className="text-xs" style={{ color: "#92400e" }}>
              Pengajuan akan dikirim untuk <strong>persetujuan manajemen</strong>. Anda akan mendapat notifikasi push setelah diproses.
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl text-sm font-bold text-white shadow-lg"
            style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}
          >
            Kirim Form Pengadaan
          </button>
        </form>
      </div>
    </div>
  );
}
