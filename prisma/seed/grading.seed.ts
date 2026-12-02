import type { PrismaClient } from "@prisma/client";

const STANDARD_BANGLADESH_RANGES = [
  { minMarks: 80, maxMarks: 100, grade: "A+", gradePoint: 5.0, description: "Outstanding", order: 1 },
  { minMarks: 70, maxMarks: 79, grade: "A", gradePoint: 4.0, description: "Excellent", order: 2 },
  { minMarks: 60, maxMarks: 69, grade: "A-", gradePoint: 3.5, description: "Very Good", order: 3 },
  { minMarks: 50, maxMarks: 59, grade: "B", gradePoint: 3.0, description: "Good", order: 4 },
  { minMarks: 40, maxMarks: 49, grade: "C", gradePoint: 2.0, description: "Satisfactory", order: 5 },
  { minMarks: 33, maxMarks: 39, grade: "D", gradePoint: 1.0, description: "Pass", order: 6 },
  { minMarks: 0, maxMarks: 32, grade: "F", gradePoint: 0.0, description: "Fail", order: 7 },
] as const;

export async function seedGradingScale(prisma: PrismaClient): Promise<{
  status: "created" | "skipped";
  ranges: number;
}> {
  const existing = await prisma.gradingScale.findFirst({
    where: { isDefault: true },
    include: { _count: { select: { ranges: true } } },
  });

  if (existing) {
    console.info(
      `[Grading] Default scale already exists ("${existing.name}"), skipping.`
    );
    return { status: "skipped", ranges: existing._count.ranges };
  }

  const created = await prisma.gradingScale.create({
    data: {
      name: "Standard Grading (Bangladesh)",
      isDefault: true,
      ranges: {
        create: STANDARD_BANGLADESH_RANGES.map((range) => ({
          minMarks: range.minMarks,
          maxMarks: range.maxMarks,
          grade: range.grade,
          gradePoint: range.gradePoint,
          description: range.description,
          order: range.order,
        })),
      },
    },
    include: { _count: { select: { ranges: true } } },
  });

  console.info(
    `[Grading] Created "${created.name}" with ${created._count.ranges} ranges.`
  );
  return { status: "created", ranges: created._count.ranges };
}
