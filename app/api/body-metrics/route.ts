import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "غير مصرح لك." }, { status: 401 });
  }

  const { weightKg } = await request.json();
  if (!weightKg) {
    return NextResponse.json({ error: "الرجاء إدخال الوزن." }, { status: 400 });
  }

  await prisma.bodyMetric.create({
    data: { userId: session.user.id, weightKg: Number(weightKg) },
  });

  // نحدّث وزن اليوزر الحالي كمان عشان يتزامن مع باقي الحسابات
  await prisma.user.update({
    where: { id: session.user.id },
    data: { weightKg: Number(weightKg) },
  });

  return NextResponse.json({ success: true });
}
