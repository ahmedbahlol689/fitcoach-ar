import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProfileClient } from "./profile-client";

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) redirect("/login");

  return (
    <ProfileClient
      name={user.name ?? ""}
      email={user.email}
      heightCm={user.heightCm}
      weightKg={user.weightKg}
      weightUnitPref={user.weightUnitPref}
    />
  );
}
