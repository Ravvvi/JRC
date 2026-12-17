"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const DEFAULT_ADMIN_WHATSAPP = "6282295983438";

function normalizeWhatsAppNumber(raw?: string | null): string {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return DEFAULT_ADMIN_WHATSAPP;
  if (digits.startsWith("0")) return "62" + digits.slice(1);
  if (digits.startsWith("62")) return digits;
  return "62" + digits;
}

export default function FloatingWhatsAppButton() {
  const pathname = usePathname();
  const [waNumber, setWaNumber] = useState(DEFAULT_ADMIN_WHATSAPP);

  useEffect(() => {
    let active = true;

    const loadWhatsApp = async () => {
      try {
        const res = await fetch(`/api/site-settings?t=${Date.now()}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        if (active && data?.ok && data?.settings) {
          const rawNumber =
            data.settings.adminWhatsapp ||
            data.settings.admin_whatsapp ||
            DEFAULT_ADMIN_WHATSAPP;
          setWaNumber(normalizeWhatsAppNumber(rawNumber));
        }
      } catch {
        // Gunakan nomor default jika gagal memuat
      }
    };

    loadWhatsApp();
    return () => {
      active = false;
    };
  }, []);

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/absensi")) {
    return null;
  }

  const defaultMessage = encodeURIComponent(
    "Halo Admin CS JavaRobotik Community! Saya ingin bertanya mengenai informasi kelas dan pendaftaran member."
  );

  return (
    <a
      href={`https://wa.me/${waNumber}?text=${defaultMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Customer Service JavaRobotik via WhatsApp"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white shadow-lg shadow-emerald-600/30 pl-3.5 pr-4 py-3 transition-all duration-200"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-30" />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-6 h-6 relative"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.46 3.475 1.334 4.988L2 22l5.184-1.359a9.923 9.923 0 0 0 4.847 1.26h.004c5.515 0 9.969-4.454 9.969-9.969A9.938 9.938 0 0 0 12.031 2zm5.818 14.129c-.244.687-1.418 1.314-1.969 1.397-.504.076-1.142.108-1.842-.114-.425-.135-.97-.315-1.668-.617-2.936-1.268-4.853-4.222-5-4.418-.146-.195-1.194-1.588-1.194-3.029 0-1.441.755-2.149 1.023-2.442.268-.293.585-.366.78-.366.195 0 .39.002.561.01.18.009.421-.068.659.503.244.586.829 2.026.902 2.172.073.147.122.318.024.513-.097.195-.146.317-.292.488-.147.171-.308.382-.439.513-.146.146-.299.305-.128.598.171.293.759 1.252 1.63 2.028 1.12.999 2.064 1.309 2.357 1.455.293.147.463.122.634-.073.171-.195.732-.854.927-1.147.195-.293.39-.244.659-.146.268.097 1.707.805 2 .951.293.147.488.22.561.342.073.122.073.708-.171 1.395z" />
        </svg>
      </span>
      <span className="text-xs sm:text-sm font-bold tracking-tight">
        Tanya CS
      </span>
    </a>
  );
}