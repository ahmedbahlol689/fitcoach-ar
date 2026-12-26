import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildWeekTemplate } from "@/lib/programs";
import type { ProgramType } from "@prisma/client";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "غير مصرح لك." }, { status: 401 });
  }

  try {
    const { type, daysPerWeek } = (await request.json()) as {
      type: ProgramType;
      daysPerWeek: number;
    };

    if (!type || !daysPerWeek) {
      return NextResponse.json(
        { error: "الرجاء اختيار نظام تدريب وعدد أيام." },
        { status: 400 }
      );
    }

    // نلغي أي برنامج نشط سابق
    await prisma.program.updateMany({
      where: { userId: session.user.id, isActive: true },
      data: { isActive: false },
    });

    const weekTemplate = buildWeekTemplate(type, daysPerWeek);

    const program = await prisma.program.create({
      data: {
        userId: session.user.id,
        type,
        daysPerWeek,
        durationWeeks: 12,
        isActive: true,
      },
    });

    // نبني كل الأيام السبعة، ولكل يوم تمرين نجيب تمارين حقيقية من قاعدة البيانات
    for (let dayOfWeek = 0; dayOfWeek < 7; dayOfWeek++) {
      const template = weekTemplate[dayOfWeek];
      const isRestDay = template.muscles.length === 0;

      const programDay = await prisma.programDay.create({
        data: {
          programId: program.id,
          dayOfWeek,
          label: template.label,
          isRestDay,
        },
      });

      if (isRestDay) continue;

      // نختار حتى تمرينين لكل عضلة مستهدفة في اليوم، بحد أقصى 6 تمارين لليوم
      const dayExercises = [];
      for (const muscle of template.muscles) {
        const found = await prisma.exercise.findMany({
          where: { muscleGroup: muscle },
          take: 2,
        });
        dayExercises.push(...found);
      }

      const limited = dayExercises.slice(0, 6);

      await prisma.programDayExercise.createMany({
        data: limited.map((ex, index) => ({
          programDayId: programDay.id,
          exerciseId: ex.id,
          order: index,
          targetSets: 4,
          targetRepsMin: 8,
          targetRepsMax: 12,
        })),
      });
    }

    return NextResponse.json({ programId: program.id });
  } catch (error) {
    console.error("Program creation error:", error);
    return NextResponse.json(
      { error: "حدث خطأ أثناء إنشاء البرنامج." },
      { status: 500 }
    );
  }
}
