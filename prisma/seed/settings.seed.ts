import type { PrismaClient } from "@prisma/client";

export async function seedSchoolSettings(prisma: PrismaClient): Promise<{
  status: "created" | "skipped";
}> {
  const existing = await prisma.schoolSettings.findUnique({
    where: { id: "singleton" },
  });

  if (existing) {
    console.info(
      `[Settings] SchoolSettings singleton already exists ("${existing.schoolName}"), skipping.`
    );
    return { status: "skipped" };
  }

  const created = await prisma.schoolSettings.create({
    data: {
      id: "singleton",
      schoolName: "Demo High School",
      schoolNameBn: "ডেমো উচ্চ বিদ্যালয়",
      defaultLanguage: "en",
      timezone: "Asia/Dhaka",
      currency: "BDT",
      studentIdFormat: "STU-{YEAR}-{SEQ}",
      receiptFormat: "RCP-{YEAR}-{SEQ}",
    },
  });

  console.info(`[Settings] Created SchoolSettings for "${created.schoolName}".`);
  return { status: "created" };
}
