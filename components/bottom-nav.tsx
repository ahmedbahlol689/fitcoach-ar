"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Dumbbell, LineChart, User } from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "الرئيسية", icon: Home },
  { href: "/exercises", label: "التمارين", icon: Dumbbell },
  { href: "/progress", label: "المتابعة", icon: LineChart },
  { href: "/profile", label: "الحساب", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 right-0 w-full z-50 flex flex-row-reverse justify-around items-center h-20 px-4 pb-safe bg-surface-container-low/90 backdrop-blur-xl border-t border-outline-variant">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname?.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center justify-center gap-1 w-full h-full transition-all ${
              active
                ? "text-primary-fixed-dim border-t-2 border-primary-fixed-dim"
                : "text-on-surface-variant"
            }`}
          >
            <Icon size={22} />
            <span className="text-label-caps">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
