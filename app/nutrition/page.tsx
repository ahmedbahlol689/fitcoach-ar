import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { calculateDailyCalorieTarget, calculateMacroTargets } from "@/lib/nutrition";
import { NutritionClient } from "./nutrition-client";

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export default async function NutritionPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) redirect("/login");

  const todaysMeals = await prisma.nutritionLog.findMany({
    where: { userId: user.id, date: { gte: startOfToday() } },
    orderBy: { date: "desc" },
  });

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

  const macroTargets =
    user.weightKg && user.goal
      ? calculateMacroTargets(dailyTarget, user.weightKg, user.goal)
      : { proteinG: 150, carbsG: 200, fatG: 60 };

  return (
    <NutritionClient
      dailyTarget={dailyTarget}
      macroTargets={macroTargets}
      initialMeals={todaysMeals.map((m) => ({
        id: m.id,
        mealName: m.mealName,
        calories: m.calories,
        proteinG: m.proteinG,
        carbsG: m.carbsG,
        fatG: m.fatG,
      }))}
    />
  );
}
