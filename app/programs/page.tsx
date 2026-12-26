"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dumbbell, Check } from "lucide-react";
import type { ProgramType } from "@prisma/client";
import { PROGRAM_INFO } from "@/lib/programs";

const PROGRAM_TYPES: ProgramType[] = [
  "PPL",
  "UPPER_LOWER",
  "FULL_BODY",
  "BRO_SPLIT",
];

export default function ProgramSelectionPage() {
  const router = useRouter();
  const [daysPerWeek, setDaysPerWeek] = useState(4);
  const [selectedType, setSelectedType] = useState<ProgramType | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleConfirm() {
    if (!selectedType) return;
    setSaving(true);
    setError(null);

    const res = await fetch("/api/programs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: selectedType, daysPerWeek }),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "حدث خطأ، حاول مرة أخرى.");
      return;
    }

    router.push("/schedule");
    router.refresh();
  }

  return (
    <main className="min-h-screen px-margin-mobile py-8 max-w-lg mx-auto flex flex-col gap-stack-lg pb-28">
      <div>
        <h1 className="text-headline-lg-mobile font-bold text-on-surface mb-1">
          اختر نظامك التدريبي
        </h1>
        <p className="text-on-surface-variant text-sm">
          حدد نظام التدريب المناسب لأهدافك وعدد الأيام المتاحة لك للتمرين.
        </p>
      </div>

      {/* عدد الأيام */}
      <div>
        <label className="text-label-caps text-on-surface-variant uppercase tracking-wider mb-3 block">
          أيام التدريب في الأسبوع
        </label>
        <div className="grid grid-cols-4 gap-2">
          {[3, 4, 5, 6].map((d) => (
            <button
              key={d}
              onClick={() => setDaysPerWeek(d)}
              className={`py-3 rounded glass-panel font-bold transition-all ${
                daysPerWeek === d
                  ? "border-primary-fixed text-primary-fixed"
                  : "text-on-surface-variant"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* أنظمة التدريب */}
      <div className="flex flex-col gap-3">
        {PROGRAM_TYPES.map((type) => {
          const info = PROGRAM_INFO[type];
          const isSelected = selectedType === type;
          return (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`glass-panel rounded-lg p-4 text-right transition-all relative overflow-hidden ${
                isSelected ? "border-primary-fixed" : ""
              }`}
            >
              {isSelected && (
                <span className="absolute top-3 left-3 bg-primary-fixed text-on-primary rounded-full p-1">
                  <Check size={14} />
                </span>
              )}
              <div className="flex items-center gap-2 mb-2 text-primary-fixed">
                <Dumbbell size={20} />
                <h3 className="font-bold text-on-surface">{info.title}</h3>
              </div>
              <p className="text-sm text-on-surface-variant mb-2">
                {info.description}
              </p>
              <p className="text-xs text-secondary-fixed-dim">
                {info.recommended}
              </p>
            </button>
          );
        })}
      </div>

      {error && <p className="text-error text-sm text-center">{error}</p>}

      <button
        onClick={handleConfirm}
        disabled={!selectedType || saving}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-primary-fixed text-on-primary py-4 rounded font-bold flex items-center justify-center gap-2 disabled:opacity-40 shadow-[0_4px_20px_rgba(197,244,0,0.3)]"
      >
        {saving ? "جاري الإنشاء..." : "تأكيد الاختيار"}
        <Check size={20} />
      </button>
    </main>
  );
}
