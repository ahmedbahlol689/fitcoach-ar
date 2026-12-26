import { redirect } from "next/navigation";
import Link from "next/link";
import { CalendarDays, ChevronLeft, Dumbbell, BedDouble, History } from "lucide-react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BottomNav } from "@/components/bottom-nav";

const DAY_NAMES_AR = [
  "السبت",
  "الأحد",
  "الاثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
];

// بيحسب index اليوم الحالي بحيث السبت = 0 والجمعة = 6 (الأسبوع المصري/العربي)
function getTodayIndex() {
  const jsDay = new Date().getDay(); // الأحد = 0 ... السبت = 6 في جافاسكريبت
  return (jsDay + 1) % 7;
}

export default async function SchedulePage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const program = await prisma.program.findFirst({
    where: { userId: session.user.id, isActive: true },
    include: {
      days: {
        orderBy: { dayOfWeek: "asc" },
        include: { exercises: true },
      },
    },
  });

  if (!program) redirect("/programs");

  const todayIndex = getTodayIndex();

  return (
    <main className="min-h-screen px-margin-mobile py-8 max-w-lg mx-auto pb-28">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-primary-fixed">
          <CalendarDays size={20} />
          <h1 className="text-headline-lg font-bold">الخطة الأسبوعية</h1>
        </div>
        <Link
          href="/history"
          className="flex items-center gap-1 text-on-surface-variant text-sm"
        >
          <History size={16} /> السجل
        </Link>
      </div>
      <p className="text-on-surface-variant text-sm mb-6">
        برنامجك الحالي: {program.type === "PPL" && "دفع / سحب / أرجل"}
        {program.type === "UPPER_LOWER" && "علوي / سفلي"}
        {program.type === "FULL_BODY" && "الجسم بالكامل"}
        {program.type === "BRO_SPLIT" && "عضلة واحدة"} — {program.daysPerWeek}{" "}
        أيام أسبوعيًا
      </p>

      <div className="flex flex-col gap-3">
        {program.days.map((day) => {
          const isToday = day.dayOfWeek === todayIndex;
          const dayName = DAY_NAMES_AR[day.dayOfWeek];

          const content = (
            <div
              className={`glass-panel rounded-lg p-4 flex items-center justify-between transition-all ${
                isToday ? "border-primary-fixed shadow-[0_0_15px_rgba(197,244,0,0.15)]" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                    day.isRestDay
                      ? "bg-surface-container-high text-on-surface-variant"
                      : "bg-primary-fixed/10 text-primary-fixed"
                  }`}
                >
                  {day.isRestDay ? <BedDouble size={18} /> : <Dumbbell size={18} />}
                </span>
                <div>
                  <p className="font-bold text-on-surface flex items-center gap-2">
                    {dayName}
                    {isToday && (
                      <span className="text-[10px] bg-primary-fixed text-on-primary px-2 py-0.5 rounded-full">
                        اليوم
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-on-surface-variant">
                    {day.isRestDay
                      ? "يوم راحة"
                      : `${day.label} — ${day.exercises.length} تمارين`}
                  </p>
                </div>
              </div>
              {!day.isRestDay && (
                <ChevronLeft className="text-on-surface-variant" size={20} />
              )}
            </div>
          );

          return day.isRestDay ? (
            <div key={day.id}>{content}</div>
          ) : (
            <Link key={day.id} href={`/workout/${day.id}`}>
              {content}
            </Link>
          );
        })}
      </div>

      <BottomNav />
    </main>
  );
}
