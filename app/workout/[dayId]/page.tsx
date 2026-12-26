import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { WorkoutSessionClient } from "./workout-session-client";

export default async function WorkoutDayPage({
  params,
}: {
  params: Promise<{ dayId: string }>;
}) {
  const { dayId } = await params;
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });

  const programDay = await prisma.programDay.findUnique({
    where: { id: dayId },
    include: {
      exercises: {
        orderBy: { order: "asc" },
        include: { exercise: true },
      },
      program: true,
    },
  });

  if (!programDay || programDay.program.userId !== session.user.id) {
    redirect("/schedule");
  }

  return (
    <WorkoutSessionClient
      programDay={programDay}
      weightUnitPref={user?.weightUnitPref ?? "KG"}
    />
  );
}
