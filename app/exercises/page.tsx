import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { BottomNav } from "@/components/bottom-nav";
import type { MuscleGroup } from "@prisma/client";

const MUSCLE_LABELS: Record<MuscleGroup, string> = {
  CHEST: "الصدر",
  BACK: "الظهر",
  SHOULDERS: "الأكتاف",
  BICEPS: "البايسبس",
  TRICEPS: "الترايسبس",
  LEGS: "الأرجل",
  GLUTES: "الأرداف",
  ABS: "البطن",
  CALVES: "السمانة",
  FULL_BODY: "الجسم بالكامل",
};

export default async function ExerciseLibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ muscle?: string; q?: string }>;
}) {
  const { muscle, q } = await searchParams;

  const exercises = await prisma.exercise.findMany({
    where: {
      ...(muscle ? { muscleGroup: muscle as MuscleGroup } : {}),
      ...(q
        ? {
            OR: [
              { nameAr: { contains: q } },
              { nameEn: { contains: q, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: { nameAr: "asc" },
  });

  const muscleGroups = Object.keys(MUSCLE_LABELS) as MuscleGroup[];

  return (
    <main className="min-h-screen px-margin-mobile py-8 max-w-lg mx-auto pb-28">
      <h1 className="text-headline-lg-mobile font-bold mb-4">مكتبة التمارين</h1>

      <form className="mb-4">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="ابحث عن تمرين..."
          className="w-full bg-surface-container-low border border-outline-variant rounded px-4 py-3 text-on-surface focus:outline-none focus:border-secondary-fixed-dim"
        />
      </form>

      <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-6 pb-1">
        <Link
          href="/exercises"
          className={`shrink-0 px-4 py-2 rounded text-sm font-bold ${
            !muscle
              ? "bg-primary-fixed text-on-primary"
              : "glass-panel text-on-surface-variant"
          }`}
        >
          الكل
        </Link>
        {muscleGroups.map((m) => (
          <Link
            key={m}
            href={`/exercises?muscle=${m}`}
            className={`shrink-0 px-4 py-2 rounded text-sm font-bold ${
              muscle === m
                ? "bg-primary-fixed text-on-primary"
                : "glass-panel text-on-surface-variant"
            }`}
          >
            {MUSCLE_LABELS[m]}
          </Link>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {exercises.map((ex) => (
          <Link
            key={ex.id}
            href={`/exercises/${ex.id}`}
            className="glass-panel rounded-lg p-4 flex items-center justify-between"
          >
            <div>
              <p className="font-bold text-on-surface">{ex.nameAr}</p>
              <p className="text-sm text-on-surface-variant">
                {ex.nameEn} — {MUSCLE_LABELS[ex.muscleGroup]}
              </p>
            </div>
            <span className="text-xs bg-surface-container-high px-2 py-1 rounded text-on-surface-variant">
              {ex.difficulty}
            </span>
          </Link>
        ))}

        {exercises.length === 0 && (
          <p className="text-center text-on-surface-variant py-10">
            مفيش تمارين مطابقة للبحث.
          </p>
        )}
      </div>

      <BottomNav />
    </main>
  );
}
