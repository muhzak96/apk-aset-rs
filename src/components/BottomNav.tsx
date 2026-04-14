"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, ClipboardList, User } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/berita-acara", label: "Berita Acara", icon: FileText },
  { href: "/formulir", label: "Formulir", icon: ClipboardList },
  { href: "/profil", label: "Profil", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 border-t"
      style={{
        background: "white",
        borderColor: "#e5e7eb",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.08)",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      <div className="flex items-center h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 h-full relative"
            >
              {active && (
                <span
                  className="absolute top-0 left-1/4 right-1/4 h-0.5 rounded-b-full"
                  style={{ background: "#2d9b6f" }}
                />
              )}
              <span
                className="w-8 h-8 flex items-center justify-center rounded-2xl"
                style={{ background: active ? "#e8f5ee" : "transparent" }}
              >
                <Icon
                  size={20}
                  style={{ color: active ? "#2d9b6f" : "#9ca3af" }}
                  strokeWidth={active ? 2.5 : 1.8}
                />
              </span>
              <span
                className="text-xs font-medium"
                style={{ color: active ? "#2d9b6f" : "#9ca3af", fontSize: "10px" }}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
