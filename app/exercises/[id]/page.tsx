import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, AlertTriangle, ListChecks } from "lucide-react";
import { prisma } from "@/lib/prisma";
import type { MuscleGroup, Equipment } from "@prisma/client";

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

const EQUIPMENT_LABELS: Record<Equipment, string> = {
  BARBELL: "بار",
  DUMBBELL: "دمبل",
  CABLE: "كابل",
  MACHINE: "جهاز",
  BODYWEIGHT: "وزن الجسم",
  KETTLEBELL: "كيتل بل",
  BAND: "حبل مقاومة",
};

export default async function ExerciseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const exercise = await prisma.exercise.findUnique({
    where: { id },
    include: {
      alternatives: { include: { alternative: true } },
    },
  });

  if (!exercise) notFound();

  return (
    <main className="min-h-screen max-w-lg mx-auto pb-10">
      <div className="h-48 bg-surface-container-high flex items-center justify-center relative">
        <Link
          href="/exercises"
          className="absolute top-4 right-4 bg-background/60 backdrop-blur p-2 rounded-full text-on-surface"
        >
          <ArrowRight size={20} />
        </Link>
        <span className="text-on-surface-variant text-sm">صورة التمرين</span>
      </div>

      <div className="px-margin-mobile py-6 flex flex-col gap-stack-lg">
        <div>
          <h1 className="text-headline-lg-mobile font-bold text-on-surface">
            {exercise.nameAr}
          </h1>
          <p className="text-on-surface-variant">{exercise.nameEn}</p>
          <div className="flex gap-2 mt-3">
            <span className="text-xs bg-primary-fixed/10 text-primary-fixed px-3 py-1 rounded-full">
              {MUSCLE_LABELS[exercise.muscleGroup]}
            </span>
            <span className="text-xs bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full">
              {EQUIPMENT_LABELS[exercise.equipment]}
            </span>
            <span className="text-xs bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full">
              {exercise.difficulty}
            </span>
          </div>
        </div>

        {/* خطوات الأداء */}
        <section>
          <h2 className="flex items-center gap-2 font-bold text-on-surface mb-3">
            <ListChecks size={18} className="text-primary-fixed" />
            خطوات الأداء
          </h2>
          <ol className="flex flex-col gap-2">
            {exercise.instructionsAr.map((step, i) => (
              <li key={i} className="glass-panel rounded p-3 flex gap-3 text-sm">
                <span className="text-primary-fixed font-bold shrink-0">
                  {i + 1}
                </span>
                <span className="text-on-surface-variant">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* الأخطاء الشائعة */}
        <section>
          <h2 className="flex items-center gap-2 font-bold text-on-surface mb-3">
            <AlertTriangle size={18} className="text-error" />
            الأخطاء الشائعة
          </h2>
          <div className="flex flex-col gap-2">
            {exercise.commonMistakesAr.map((mistake, i) => (
              <div
                key={i}
                className="rounded p-3 text-sm text-on-surface-variant border border-error/40 bg-error/5"
              >
                {mistake}
              </div>
            ))}
          </div>
        </section>

        {/* بدائل التمرين */}
        {exercise.alternatives.length > 0 && (
          <section>
            <h2 className="font-bold text-on-surface mb-3">بدائل التمرين</h2>
            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1">
              {exercise.alternatives.map(({ alternative }) => (
                <Link
                  key={alternative.id}
                  href={`/exercises/${alternative.id}`}
                  className="shrink-0 w-36 glass-panel rounded-lg p-3"
                >
                  <p className="font-bold text-sm text-on-surface">
                    {alternative.nameAr}
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    {EQUIPMENT_LABELS[alternative.equipment]}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
