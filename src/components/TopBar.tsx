"use client";

import { Bell, ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface TopBarProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  showNotif?: boolean;
  notifCount?: number;
  rightAction?: React.ReactNode;
}

export default function TopBar({
  title,
  subtitle,
  showBack = false,
  showNotif = false,
  notifCount = 0,
  rightAction,
}: TopBarProps) {
  const router = useRouter();

  return (
    <header
      className="sticky top-0 z-40 px-4 flex items-center h-14"
      style={{
        background: "white",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 1px 8px rgba(0,0,0,0.06)",
      }}
    >
      {showBack && (
        <button
          onClick={() => router.back()}
          className="mr-2 w-8 h-8 flex items-center justify-center rounded-xl"
          style={{ background: "#f0fdf4" }}
        >
          <ChevronLeft size={20} style={{ color: "#2d9b6f" }} />
        </button>
      )}

      <div className="flex-1 min-w-0">
        <h1
          className="font-bold text-base leading-tight truncate"
          style={{ color: "#145e3f" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs truncate" style={{ color: "#6b7280" }}>
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 ml-2">
        {rightAction}
        {showNotif && (
          <button className="relative w-9 h-9 flex items-center justify-center rounded-xl" style={{ background: "#f0fdf4" }}>
            <Bell size={18} style={{ color: "#2d9b6f" }} />
            {notifCount > 0 && (
              <span
                className="absolute top-1 right-1 w-4 h-4 rounded-full text-white flex items-center justify-center font-bold"
                style={{ background: "#ef4444", fontSize: "9px" }}
              >
                {notifCount > 9 ? "9+" : notifCount}
              </span>
            )}
          </button>
        )}
      </div>
    </header>
  );
}
