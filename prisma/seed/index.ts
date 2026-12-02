import { PrismaClient } from "@prisma/client";
import { seedSuperAdmin } from "./admin.seed";
import { seedGradingScale } from "./grading.seed";
import { seedPermissions } from "./permissions.seed";
import { seedRoles } from "./roles.seed";
import { seedSchoolSettings } from "./settings.seed";

const prisma = new PrismaClient();

async function runStep<T>(name: string, fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    console.error(`[Seed Failed] Step "${name}" encountered an error:`, error);
    throw error;
  }
}

async function main(): Promise<void> {
  console.info("Starting database seed...");
  await prisma.$connect();

  const permResult = await runStep("seedPermissions", () =>
    seedPermissions(prisma)
  );
  const roleResult = await runStep("seedRoles", () => seedRoles(prisma));
  const gradingResult = await runStep("seedGradingScale", () =>
    seedGradingScale(prisma)
  );
  const settingsResult = await runStep("seedSchoolSettings", () =>
    seedSchoolSettings(prisma)
  );
  const adminResult = await runStep("seedSuperAdmin", () =>
    seedSuperAdmin(prisma)
  );

  console.info("\nSeed Summary:");
  console.table([
    {
      Step: "Permissions",
      Created: permResult.created,
      Updated: permResult.updated,
      Status: `${permResult.total} total`,
    },
    {
      Step: "Roles",
      Created: roleResult.created,
      Updated: roleResult.updated,
      Status: `${roleResult.total} total`,
    },
    {
      Step: "Grading Scale",
      Created: gradingResult.status === "created" ? 1 : 0,
      Updated: 0,
      Status: `${gradingResult.status} (${gradingResult.ranges} ranges)`,
    },
    {
      Step: "School Settings",
      Created: settingsResult.status === "created" ? 1 : 0,
      Updated: 0,
      Status: settingsResult.status,
    },
    {
      Step: "Super Admin",
      Created: adminResult.status === "created" ? 1 : 0,
      Updated: 0,
      Status: adminResult.status,
    },
  ]);

  console.info("Database seed completed successfully.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
    process.exit(0);
  })
  .catch(async (error) => {
    console.error("Database seed aborted:", error);
    await prisma.$disconnect();
    process.exit(1);
  });
