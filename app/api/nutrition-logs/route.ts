import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "غير مصرح لك." }, { status: 401 });
  }

  try {
    const { mealName, calories, proteinG, carbsG, fatG } = await request.json();

    if (!mealName || calories == null) {
      return NextResponse.json(
        { error: "الرجاء إدخال اسم الوجبة والسعرات على الأقل." },
        { status: 400 }
      );
    }

    const log = await prisma.nutritionLog.create({
      data: {
        userId: session.user.id,
        mealName,
        calories: Number(calories),
        proteinG: Number(proteinG) || 0,
        carbsG: Number(carbsG) || 0,
        fatG: Number(fatG) || 0,
      },
    });

    return NextResponse.json({ log });
  } catch (error) {
    console.error("Nutrition log error:", error);
    return NextResponse.json({ error: "حدث خطأ أثناء الحفظ." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "غير مصرح لك." }, { status: 401 });
  }

  const { id } = await request.json();

  await prisma.nutritionLog.deleteMany({
    where: { id, userId: session.user.id },
  });

  return NextResponse.json({ success: true });
}
