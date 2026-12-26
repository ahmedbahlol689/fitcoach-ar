"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { X, Flag, Plus, Check } from "lucide-react";

type Exercise = {
  id: string;
  nameAr: string;
  nameEn: string;
  imageUrl: string | null;
};

type ProgramDayExercise = {
  id: string;
  exerciseId: string;
  targetSets: number;
  targetRepsMin: number;
  targetRepsMax: number;
  exercise: Exercise;
};

type ProgramDay = {
  id: string;
  label: string;
  exercises: ProgramDayExercise[];
};

type SetEntry = {
  weight: number;
  reps: number;
  completed: boolean;
};

export function WorkoutSessionClient({
  programDay,
  weightUnitPref,
}: {
  programDay: ProgramDay;
  weightUnitPref: "KG" | "LB";
}) {
  const router = useRouter();
  const [unit, setUnit] = useState<"KG" | "LB">(weightUnitPref);
  const [seconds, setSeconds] = useState(0);
  const [saving, setSaving] = useState(false);

  // نبدأ كل تمرين بعدد سيتات = target sets، بأوزان افتراضية صفر
  const [sets, setSets] = useState<Record<string, SetEntry[]>>(() => {
    const initial: Record<string, SetEntry[]> = {};
    for (const pde of programDay.exercises) {
      initial[pde.exerciseId] = Array.from({ length: pde.targetSets }, () => ({
        weight: 0,
        reps: pde.targetRepsMin,
        completed: false,
      }));
    }
    return initial;
  });

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  function formatTime(totalSeconds: number) {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  function updateSet(
    exerciseId: string,
    setIndex: number,
    field: "weight" | "reps",
    value: number
  ) {
    setSets((prev) => {
      const updated = [...prev[exerciseId]];
      updated[setIndex] = { ...updated[setIndex], [field]: value };
      return { ...prev, [exerciseId]: updated };
    });
  }

  function toggleComplete(exerciseId: string, setIndex: number) {
    setSets((prev) => {
      const updated = [...prev[exerciseId]];
      updated[setIndex] = {
        ...updated[setIndex],
        completed: !updated[setIndex].completed,
      };
      return { ...prev, [exerciseId]: updated };
    });
  }

  async function handleFinish() {
    setSaving(true);

    const entries = programDay.exercises.flatMap((pde) =>
      sets[pde.exerciseId].map((s, index) => ({
        exerciseId: pde.exerciseId,
        setNumber: index + 1,
        weight: s.weight,
        unit,
        reps: s.reps,
        completed: s.completed,
      }))
    );

    const res = await fetch("/api/workout-logs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        programDayId: programDay.id,
        entries,
        durationMin: Math.round(seconds / 60),
      }),
    });

    setSaving(false);

    if (res.ok) {
      router.push("/dashboard");
      router.refresh();
    }
  }

  return (
    <div className="min-h-screen pt-16 pb-24">
      <header className="fixed top-0 right-0 w-full z-50 glass-panel h-16 flex flex-row-reverse justify-between items-center px-margin-mobile">
        <div className="flex items-center gap-2">
          <span className="text-primary-fixed-dim font-bold">
            {formatTime(seconds)}
          </span>
        </div>
        <Link
          href="/schedule"
          className="text-on-surface-variant hover:text-error transition-colors p-2"
        >
          <X size={22} />
        </Link>
      </header>

      <main className="max-w-lg mx-auto px-4 py-4 flex flex-col gap-stack-lg">
        <div>
          <h1 className="text-headline-md font-bold text-primary-fixed-dim">
            {programDay.label}
          </h1>
          <p className="text-sm text-on-surface-variant">
            {programDay.exercises.length} تمارين
          </p>
        </div>

        {/* تبديل الوحدة */}
        <div className="flex justify-end items-center gap-3">
          <span
            className={`text-label-caps ${unit === "LB" ? "text-primary-fixed-dim" : "text-on-surface-variant"}`}
          >
            LBS
          </span>
          <button
            onClick={() => setUnit(unit === "KG" ? "LB" : "KG")}
            className="w-11 h-6 rounded-full bg-surface-container-highest relative transition-colors"
          >
            <span
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-primary-fixed-dim transition-all ${
                unit === "KG" ? "right-0.5" : "right-5"
              }`}
            />
          </button>
          <span
            className={`text-label-caps ${unit === "KG" ? "text-primary-fixed-dim" : "text-on-surface-variant"}`}
          >
            KG
          </span>
        </div>

        {programDay.exercises.map((pde) => (
          <article key={pde.id} className="glass-panel rounded-lg overflow-hidden">
            <div className="p-4 border-b border-outline-variant">
              <h2 className="font-bold text-on-surface">{pde.exercise.nameAr}</h2>
              <p className="text-sm text-on-surface-variant">
                {pde.exercise.nameEn} — {pde.targetSets} جولات
              </p>
            </div>

            <div className="p-4 flex flex-col gap-2">
              <div className="grid grid-cols-4 gap-2 pb-2 border-b border-outline-variant mb-2 text-center text-label-caps text-on-surface-variant">
                <div>الجولة</div>
                <div>{unit}</div>
                <div>التكرار</div>
                <div>الحالة</div>
              </div>

              {sets[pde.exerciseId].map((set, index) => (
                <div
                  key={index}
                  className={`grid grid-cols-4 gap-2 items-center p-2 rounded border transition-all ${
                    set.completed
                      ? "border-outline-variant opacity-60"
                      : "border-primary-fixed-dim/40"
                  }`}
                >
                  <div className="text-center font-bold">{index + 1}</div>
                  <input
                    type="number"
                    value={set.weight || ""}
                    onChange={(e) =>
                      updateSet(pde.exerciseId, index, "weight", Number(e.target.value))
                    }
                    className="text-center bg-transparent border-b border-outline-variant py-1 focus:outline-none focus:border-secondary-fixed-dim"
                  />
                  <input
                    type="number"
                    value={set.reps || ""}
                    onChange={(e) =>
                      updateSet(pde.exerciseId, index, "reps", Number(e.target.value))
                    }
                    className="text-center bg-transparent border-b border-outline-variant py-1 focus:outline-none focus:border-secondary-fixed-dim"
                  />
                  <div className="flex justify-center">
                    <button
                      onClick={() => toggleComplete(pde.exerciseId, index)}
                      className={`w-8 h-8 rounded flex items-center justify-center border transition-colors ${
                        set.completed
                          ? "bg-primary-fixed/20 border-primary-fixed text-primary-fixed"
                          : "border-outline-variant text-on-surface-variant"
                      }`}
                    >
                      <Check size={16} />
                    </button>
                  </div>
                </div>
              ))}

              <button
                onClick={() =>
                  setSets((prev) => ({
                    ...prev,
                    [pde.exerciseId]: [
                      ...prev[pde.exerciseId],
                      { weight: 0, reps: pde.targetRepsMin, completed: false },
                    ],
                  }))
                }
                className="mt-2 py-2 border border-dashed border-outline-variant rounded text-on-surface-variant hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-colors flex items-center justify-center gap-1 text-sm"
              >
                <Plus size={16} /> إضافة جولة
              </button>
            </div>
          </article>
        ))}
      </main>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm">
        <button
          onClick={handleFinish}
          disabled={saving}
          className="w-full bg-primary-fixed-dim text-surface h-14 rounded font-bold flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(172,214,0,0.3)] disabled:opacity-60"
        >
          <Flag size={18} />
          {saving ? "جاري الحفظ..." : "إنهاء التمرين"}
        </button>
      </div>
    </div>
  );
}
