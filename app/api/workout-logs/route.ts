import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { WeightUnit } from "@prisma/client";

type IncomingEntry = {
  exerciseId: string;
  setNumber: number;
  weight: number;
  unit: WeightUnit;
  reps: number;
  completed: boolean;
};

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "غير مصرح لك." }, { status: 401 });
  }

  try {
    const { programDayId, entries, durationMin } = (await request.json()) as {
      programDayId: string;
      entries: IncomingEntry[];
      durationMin?: number;
    };

    if (!programDayId || !entries?.length) {
      return NextResponse.json(
        { error: "بيانات التمرين غير مكتملة." },
        { status: 400 }
      );
    }

    const workoutLog = await prisma.workoutLog.create({
      data: {
        userId: session.user.id,
        programDayId,
        completed: true,
        durationMin,
        entries: {
          create: entries.map((e) => ({
            exerciseId: e.exerciseId,
            setNumber: e.setNumber,
            weight: e.weight,
            unit: e.unit,
            reps: e.reps,
            completed: e.completed,
          })),
        },
      },
    });

    return NextResponse.json({ workoutLogId: workoutLog.id });
  } catch (error) {
    console.error("Workout log save error:", error);
    return NextResponse.json(
      { error: "حدث خطأ أثناء حفظ التمرين." },
      { status: 500 }
    );
  }
}
