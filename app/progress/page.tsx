import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProgressClient } from "./progress-client";

const KEY_LIFTS = [
  { exerciseId: "back_squat", nameAr: "سكوات" },
  { exerciseId: "barbell_bench_press", nameAr: "بنش برس" },
  { exerciseId: "deadlift", nameAr: "ديدليفت" },
];

function toKg(weight: number, unit: "KG" | "LB") {
  return unit === "LB" ? weight * 0.453592 : weight;
}

export default async function ProgressPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const bodyMetrics = await prisma.bodyMetric.findMany({
    where: { userId: session.user.id, date: { gte: thirtyDaysAgo } },
    orderBy: { date: "asc" },
  });

  const weightData = bodyMetrics.map((m) => ({
    date: m.date.toLocaleDateString("ar-EG", { day: "numeric", month: "short" }),
    weight: m.weightKg,
  }));

  // شبكة الالتزام لآخر 28 يوم
  const workoutLogs = await prisma.workoutLog.findMany({
    where: { userId: session.user.id, date: { gte: thirtyDaysAgo } },
  });
  const completedDays = new Set(
    workoutLogs.filter((l) => l.completed).map((l) => l.date.toDateString())
  );

  const consistencyDays = Array.from({ length: 28 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (27 - i));
    return { date: d, completed: completedDays.has(d.toDateString()) };
  });

  const consistencyPercent = Math.round(
    (consistencyDays.filter((d) => d.completed).length / 28) * 100
  );

  // أعلى الأرقام القياسية لكل تمرين رئيسي
  const prs = [];
  for (const lift of KEY_LIFTS) {
    const entries = await prisma.workoutLogEntry.findMany({
      where: { exerciseId: lift.exerciseId, workoutLog: { userId: session.user.id } },
      orderBy: { weight: "desc" },
      take: 1,
    });
    if (entries.length > 0) {
      prs.push({
        nameAr: lift.nameAr,
        weightKg: Math.round(toKg(entries[0].weight, entries[0].unit)),
      });
    }
  }

  return (
    <ProgressClient
      weightData={weightData}
      consistencyDays={consistencyDays.map((d) => ({
        completed: d.completed,
        label: d.date.getDate(),
      }))}
      consistencyPercent={consistencyPercent}
      prs={prs}
    />
  );
}
