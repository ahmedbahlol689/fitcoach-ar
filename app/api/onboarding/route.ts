import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "غير مصرح لك." }, { status: 401 });
  }

  try {
    const { gender, age, heightCm, weightKg, activityLevel, goal } =
      await request.json();

    if (!gender || !age || !heightCm || !weightKg || !activityLevel || !goal) {
      return NextResponse.json(
        { error: "الرجاء إكمال كل الخطوات قبل التأكيد." },
        { status: 400 }
      );
    }

    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        gender,
        age,
        heightCm,
        weightKg,
        activityLevel,
        goal,
        onboardingDone: true,
        // أول قياس وزن يتسجل تلقائيًا في سجل المتابعة
        bodyMetrics: {
          create: { weightKg },
        },
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Onboarding save error:", error);
    return NextResponse.json(
      { error: "حدث خطأ أثناء الحفظ، حاول مرة أخرى." },
      { status: 500 }
    );
  }
}
