import { ActivityLevel, Gender, Goal } from "@prisma/client";

const ACTIVITY_MULTIPLIER: Record<ActivityLevel, number> = {
  SEDENTARY: 1.2,
  LIGHT: 1.375,
  MODERATE: 1.55,
  ACTIVE: 1.725,
  VERY_ACTIVE: 1.9,
};

const GOAL_ADJUSTMENT: Record<Goal, number> = {
  CUTTING: -500,
  BULKING: 300,
  MAINTENANCE: 0,
};

/** معادلة Mifflin-St Jeor لحساب السعرات الأساسية (BMR) ثم إجمالي الاحتياج اليومي (TDEE) */
export function calculateDailyCalorieTarget({
  gender,
  weightKg,
  heightCm,
  age,
  activityLevel,
  goal,
}: {
  gender: Gender;
  weightKg: number;
  heightCm: number;
  age: number;
  activityLevel: ActivityLevel;
  goal: Goal;
}) {
  const bmr =
    10 * weightKg +
    6.25 * heightCm -
    5 * age +
    (gender === "MALE" ? 5 : -161);

  const tdee = bmr * ACTIVITY_MULTIPLIER[activityLevel];
  const target = Math.round(tdee + GOAL_ADJUSTMENT[goal]);

  return target;
}

/** توزيع الماكروز: بروتين وفق وزن الجسم، والباقي بين الكارب والدهون */
export function calculateMacroTargets(dailyCalories: number, weightKg: number, goal: Goal) {
  const proteinPerKg = goal === "CUTTING" ? 2.2 : 1.8;
  const proteinG = Math.round(weightKg * proteinPerKg);
  const proteinCalories = proteinG * 4;

  const fatCalories = dailyCalories * 0.25;
  const fatG = Math.round(fatCalories / 9);

  const carbsCalories = dailyCalories - proteinCalories - fatCalories;
  const carbsG = Math.max(Math.round(carbsCalories / 4), 0);

  return { proteinG, carbsG, fatG };
}
