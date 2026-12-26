import { MuscleGroup, ProgramType } from "@prisma/client";

// يوم واحد في القالب: تسمية باللغة العربية + العضلات المستهدفة (فاضية = يوم راحة)
export type DayTemplate = { label: string; muscles: MuscleGroup[] };

/**
 * بيرجع قالب توزيع الأيام السبعة (0 = السبت ... 6 = الجمعة)
 * حسب نوع البرنامج وعدد أيام التمرين المختارة.
 */
export function buildWeekTemplate(
  type: ProgramType,
  daysPerWeek: number
): DayTemplate[] {
  const REST: DayTemplate = { label: "راحة", muscles: [] };

  const PUSH: DayTemplate = {
    label: "دفع (صدر، أكتاف، ترايسبس)",
    muscles: ["CHEST", "SHOULDERS", "TRICEPS"],
  };
  const PULL: DayTemplate = {
    label: "سحب (ظهر، بايسبس)",
    muscles: ["BACK", "BICEPS"],
  };
  const LEGS: DayTemplate = {
    label: "أرجل",
    muscles: ["LEGS", "GLUTES", "CALVES"],
  };
  const UPPER: DayTemplate = {
    label: "الجزء العلوي",
    muscles: ["CHEST", "BACK", "SHOULDERS", "BICEPS", "TRICEPS"],
  };
  const LOWER: DayTemplate = {
    label: "الجزء السفلي",
    muscles: ["LEGS", "GLUTES", "CALVES", "ABS"],
  };
  const FULL: DayTemplate = {
    label: "الجسم بالكامل",
    muscles: ["CHEST", "BACK", "LEGS", "SHOULDERS", "ABS"],
  };
  const CHEST_DAY: DayTemplate = { label: "صدر", muscles: ["CHEST"] };
  const BACK_DAY: DayTemplate = { label: "ظهر", muscles: ["BACK"] };
  const SHOULDERS_DAY: DayTemplate = { label: "أكتاف", muscles: ["SHOULDERS"] };
  const ARMS_DAY: DayTemplate = {
    label: "بايسبس وترايسبس",
    muscles: ["BICEPS", "TRICEPS"],
  };
  const LEGS_ABS_DAY: DayTemplate = {
    label: "أرجل وبطن",
    muscles: ["LEGS", "GLUTES", "CALVES", "ABS"],
  };

  let workoutDays: DayTemplate[] = [];

  switch (type) {
    case "PPL":
      if (daysPerWeek <= 3) workoutDays = [PUSH, PULL, LEGS];
      else if (daysPerWeek === 4) workoutDays = [PUSH, PULL, LEGS, PUSH];
      else if (daysPerWeek === 5) workoutDays = [PUSH, PULL, LEGS, PUSH, PULL];
      else workoutDays = [PUSH, PULL, LEGS, PUSH, PULL, LEGS];
      break;

    case "UPPER_LOWER":
      if (daysPerWeek <= 3) workoutDays = [UPPER, LOWER, UPPER];
      else if (daysPerWeek === 4) workoutDays = [UPPER, LOWER, UPPER, LOWER];
      else workoutDays = [UPPER, LOWER, UPPER, LOWER, UPPER, LOWER];
      break;

    case "FULL_BODY":
      workoutDays = Array(Math.min(daysPerWeek, 6)).fill(FULL);
      break;

    case "BRO_SPLIT":
      workoutDays = [
        CHEST_DAY,
        BACK_DAY,
        SHOULDERS_DAY,
        LEGS_ABS_DAY,
        ARMS_DAY,
      ].slice(0, Math.min(daysPerWeek, 5));
      break;
  }

  // نوزّع أيام التمرين على الأسبوع بالتساوي مع أيام راحة بينها قدر الإمكان
  const week: DayTemplate[] = Array(7).fill(REST);
  const gap = Math.floor(7 / workoutDays.length);
  let dayIndex = 0;

  for (const workout of workoutDays) {
    if (dayIndex >= 7) break;
    week[dayIndex] = workout;
    dayIndex += Math.max(gap, 1);
  }

  return week;
}

export const PROGRAM_INFO: Record<
  ProgramType,
  { title: string; description: string; recommended: string }
> = {
  PPL: {
    title: "دفع / سحب / أرجل (PPL)",
    description:
      "نظام يعتمد على تقسيم العضلات حسب حركة الدفع والسحب. مثالي لبناء الكتلة العضلية وتوزيع الجهد بشكل متوازن.",
    recommended: "الأفضل لمن يتمرن 4-6 أيام أسبوعيًا.",
  },
  UPPER_LOWER: {
    title: "علوي / سفلي",
    description:
      "تقسيم يركز على تمرين النصف العلوي في يوم والسفلي في يوم آخر، ممتاز لزيادة تكرار تمرين كل عضلة أسبوعيًا.",
    recommended: "الأفضل لمن يتمرن 3-4 أيام أسبوعيًا.",
  },
  FULL_BODY: {
    title: "الجسم بالكامل (Full Body)",
    description:
      "تمرين جميع عضلات الجسم في حصة واحدة. الخيار الأفضل للمبتدئين أو لمن يملكون وقتًا محدودًا للتمرين.",
    recommended: "الأفضل لمن يتمرن 3 أيام أسبوعيًا.",
  },
  BRO_SPLIT: {
    title: "عضلة واحدة (Bro Split)",
    description:
      "التركيز على عضلة أو عضلتين كحد أقصى في اليوم، يوفر أعلى درجات التركيز الحجمي لكل عضلة لكن بتكرار أسبوعي أقل.",
    recommended: "الأفضل لمن يتمرن 5 أيام أسبوعيًا.",
  },
};
