import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BottomNav } from "@/components/bottom-nav";

function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

export default async function HistoryPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  const logs = await prisma.workoutLog.findMany({
    where: {
      userId: session.user.id,
      date: { gte: startOfMonth, lt: endOfMonth },
    },
    include: { programDay: true },
    orderBy: { date: "desc" },
  });

  const completedDates = new Set(
    logs.filter((l) => l.completed).map((l) => l.date.getDate())
  );

  const totalDays = daysInMonth(now.getFullYear(), now.getMonth());
  const firstWeekday = (startOfMonth.getDay() + 1) % 7; // محاذاة السبت كأول يوم

  const cells = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  const monthName = now.toLocaleDateString("ar-EG", { month: "long", year: "numeric" });

  return (
    <main className="min-h-screen px-margin-mobile py-8 max-w-lg mx-auto pb-28">
      <h1 className="text-headline-lg-mobile font-bold mb-1">سجل التمارين</h1>
      <p className="text-on-surface-variant mb-6">{monthName}</p>

      <div className="glass-panel rounded-lg p-4 mb-6">
        <div className="grid grid-cols-7 gap-1 mb-2 text-center text-xs text-on-surface-variant">
          {["س", "ح", "ن", "ث", "ر", "خ", "ج"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (day === null) return <div key={i} />;
            const isCompleted = completedDates.has(day);
            const isToday = day === now.getDate();
            return (
              <div
                key={i}
                className={`aspect-square rounded flex items-center justify-center text-xs ${
                  isCompleted
                    ? "bg-primary-fixed text-on-primary font-bold"
                    : "bg-surface-container-low text-on-surface-variant"
                } ${isToday ? "ring-2 ring-secondary-fixed-dim" : ""}`}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      <h2 className="font-bold mb-3">آخر التمارين</h2>
      <div className="flex flex-col gap-2">
        {logs.map((log) => (
          <div key={log.id} className="glass-panel rounded-lg p-4 flex justify-between items-center">
            <div>
              <p className="font-bold">{log.programDay?.label ?? "تمرين"}</p>
              <p className="text-xs text-on-surface-variant">
                {log.date.toLocaleDateString("ar-EG", { day: "numeric", month: "long" })}
              </p>
            </div>
            <span
              className={`text-xs px-3 py-1 rounded-full ${
                log.completed
                  ? "bg-primary-fixed/10 text-primary-fixed"
                  : "bg-error/10 text-error"
              }`}
            >
              {log.completed ? "مكتمل" : "لم يكتمل"}
            </span>
          </div>
        ))}

        {logs.length === 0 && (
          <p className="text-center text-on-surface-variant py-10">
            لسه معملتش أي تمرين الشهر ده.
          </p>
        )}
      </div>

      <BottomNav />
    </main>
  );
}
