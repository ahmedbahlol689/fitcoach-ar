"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { Scale, LogOut, User } from "lucide-react";
import { BottomNav } from "@/components/bottom-nav";
import type { WeightUnit } from "@prisma/client";

export function ProfileClient({
  name,
  email,
  heightCm,
  weightKg,
  weightUnitPref,
}: {
  name: string;
  email: string;
  heightCm: number | null;
  weightKg: number | null;
  weightUnitPref: WeightUnit;
}) {
  const [unit, setUnit] = useState(weightUnitPref);

  async function handleUnitChange(newUnit: WeightUnit) {
    setUnit(newUnit);
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ weightUnitPref: newUnit }),
    });
  }

  return (
    <main className="min-h-screen px-margin-mobile py-8 max-w-lg mx-auto pb-28">
      <section className="flex flex-col items-center gap-2 mb-6">
        <div className="w-28 h-28 rounded-full bg-surface-container-high flex items-center justify-center border-2 border-primary-fixed-dim">
          <User size={40} className="text-on-surface-variant" />
        </div>
        <h1 className="text-headline-md font-bold">{name}</h1>
        <p className="text-on-surface-variant text-sm">{email}</p>

        <div className="flex gap-4 mt-2">
          <div className="bg-surface-container-high px-4 py-2 rounded text-center border border-outline-variant">
            <div className="text-xl font-bold text-primary-fixed-dim">
              {weightKg ?? "--"}
            </div>
            <div className="text-[10px] text-on-surface-variant uppercase">كجم</div>
          </div>
          <div className="bg-surface-container-high px-4 py-2 rounded text-center border border-outline-variant">
            <div className="text-xl font-bold text-primary-fixed-dim">
              {heightCm ?? "--"}
            </div>
            <div className="text-[10px] text-on-surface-variant uppercase">سم</div>
          </div>
        </div>
      </section>

      <h3 className="font-bold mb-3 border-b border-outline-variant pb-2 inline-block">
        الإعدادات العامة
      </h3>

      <div className="glass-panel rounded p-4 flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <Scale size={18} className="text-on-surface-variant" />
          <span>وحدة الوزن</span>
        </div>
        <div className="flex bg-surface-container-high rounded border border-outline-variant overflow-hidden">
          <button
            onClick={() => handleUnitChange("KG")}
            className={`px-4 py-1 text-sm font-bold ${
              unit === "KG" ? "bg-primary-fixed-dim text-surface" : "text-on-surface-variant"
            }`}
          >
            كجم
          </button>
          <button
            onClick={() => handleUnitChange("LB")}
            className={`px-4 py-1 text-sm font-bold ${
              unit === "LB" ? "bg-primary-fixed-dim text-surface" : "text-on-surface-variant"
            }`}
          >
            رطل
          </button>
        </div>
      </div>

      <button
        onClick={() => signOut({ callbackUrl: "/login" })}
        className="w-full glass-panel border-error/40 hover:bg-error/10 transition-colors p-4 flex items-center justify-center gap-2 text-error mt-6 rounded"
      >
        <LogOut size={18} />
        <span className="font-bold">تسجيل الخروج</span>
      </button>

      <BottomNav />
    </main>
  );
}
