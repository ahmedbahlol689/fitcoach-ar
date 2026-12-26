import { redirect } from "next/navigation";
import Link from "next/link";
import { Flame, Trophy, ChevronLeft, CalendarDays } from "lucide-react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { calculateDailyCalorieTarget, calculateMacroTargets } from "@/lib/nutrition";
import { BottomNav } from "@/components/bottom-nav";

function getTodayIndex() {
  const jsDay = new Date().getDay();
  return (jsDay + 1) % 7;
}

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) redirect("/login");
  if (!user.onboardingDone) redirect("/onboarding");

  const program = await prisma.program.findFirst({
    where: { userId: user.id, isActive: true },
    include: { days: { include: { exercises: { include: { exercise: true } } } } },
  });

  if (!program) redirect("/programs");

  const todayIndex = getTodayIndex();
  const todayProgramDay = program.days.find((d) => d.dayOfWeek === todayIndex);

  const todayStart = startOfToday();
  const todaysMeals = await prisma.nutritionLog.findMany({
    where: { userId: user.id, date: { gte: todayStart } },
  });
  const caloriesConsumed = todaysMeals.reduce((sum, m) => sum + m.calories, 0);

  const dailyTarget =
    user.gender && user.weightKg && user.heightCm && user.age && user.activityLevel && user.goal
      ? calculateDailyCalorieTarget({
          gender: user.gender,
          weightKg: user.weightKg,
          heightCm: user.heightCm,
          age: user.age,
          activityLevel: user.activityLevel,
          goal: user.goal,
        })
      : 2200;

  const macros = user.weightKg && user.goal
    ? calculateMacroTargets(dailyTarget, user.weightKg, user.goal)
    : { proteinG: 150, carbsG: 200, fatG: 60 };

  const caloriesRemaining = Math.max(dailyTarget - caloriesConsumed, 0);
  const progressPercent = Math.min((caloriesConsumed / dailyTarget) * 100, 100);

  // آخر إنجاز: أطول سلسلة أيام متتالية فيها تمرين مكتمل
  const completedLogs = await prisma.workoutLog.count({
    where: { userId: user.id, completed: true },
  });

  return (
    <main className="min-h-screen px-margin-mobile py-8 max-w-lg mx-auto pb-28">
      <h1 className="text-headline-lg-mobile font-bold mb-6">
        أهلاً {user.name} 👋
      </h1>

      {/* تمرين اليوم */}
      <section className="mb-stack-lg">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-headline-md font-bold">تمرين اليوم</h2>
          <Link href="/schedule" className="flex items-center gap-1 text-sm text-on-surface-variant">
            <CalendarDays size={14} /> عرض الجدول
          </Link>
        </div>
        {todayProgramDay && !todayProgramDay.isRestDay ? (
          <Link
            href={`/workout/${todayProgramDay.id}`}
            className="glass-panel rounded-lg p-5 flex items-center justify-between block"
          >
            <div>
              <p className="font-bold text-lg text-primary-fixed">
                {todayProgramDay.label}
              </p>
              <p className="text-sm text-on-surface-variant">
                {todayProgramDay.exercises.length} تمارين
              </p>
            </div>
            <span className="bg-primary-fixed text-on-primary px-4 py-2 rounded font-bold text-sm flex items-center gap-1">
              ابدأ <ChevronLeft size={16} />
            </span>
          </Link>
        ) : (
          <div className="glass-panel rounded-lg p-5 text-center text-on-surface-variant">
            النهاردة يوم راحة 😌 خد وقتك للتعافي.
          </div>
        )}
      </section>

      {/* السعرات */}
      <section className="mb-stack-lg">
        <h2 className="text-headline-md font-bold mb-3">السعرات المستهلكة</h2>
        <div className="glass-panel rounded-lg p-5 flex items-center gap-4">
          <div className="relative w-24 h-24 shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#353534" strokeWidth="10" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#c5f400"
                strokeWidth="10"
                strokeDasharray={`${(progressPercent / 100) * 264} 264`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-bold text-primary-fixed">
                {caloriesRemaining}
              </span>
              <span className="text-[10px] text-on-surface-variant">متبقي</span>
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">بروتين</span>
              <span className="font-bold">{macros.proteinG}g</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">كاربوهيدرات</span>
              <span className="font-bold text-secondary-fixed-dim">
                {macros.carbsG}g
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">دهون</span>
              <span className="font-bold">{macros.fatG}g</span>
            </div>
          </div>
        </div>
      </section>

      {/* آخر إنجاز */}
      <section>
        <h2 className="text-headline-md font-bold mb-3">آخر إنجاز</h2>
        <div className="glass-panel rounded-lg p-6 flex flex-col items-center text-center gap-2">
          <span className="bg-primary-fixed/10 text-primary-fixed rounded-full p-3">
            <Trophy size={24} />
          </span>
          <p className="font-bold text-primary-fixed">
            {completedLogs} تمرين مكتمل حتى الآن
          </p>
          <p className="text-sm text-on-surface-variant flex items-center gap-1">
            <Flame size={14} /> استمر على نفس الأداء القوي!
          </p>
        </div>
      </section>

      <BottomNav />
    </main>
  );
}
