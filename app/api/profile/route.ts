import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { WeightUnit } from "@prisma/client";

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "غير مصرح لك." }, { status: 401 });
  }

  const { weightUnitPref } = (await request.json()) as {
    weightUnitPref: WeightUnit;
  };

  await prisma.user.update({
    where: { id: session.user.id },
    data: { weightUnitPref },
  });

  return NextResponse.json({ success: true });
}
