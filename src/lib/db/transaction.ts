import { Prisma } from "@prisma/client";
import { prisma } from "./prisma";

export type TransactionClient = Prisma.TransactionClient;

export async function runInTransaction<T>(
  fn: (tx: TransactionClient) => Promise<T>,
  options?: { timeout?: number; isolationLevel?: Prisma.TransactionIsolationLevel }
): Promise<T> {
  return prisma.$transaction(fn, {
    timeout: options?.timeout ?? 15000,
    isolationLevel: options?.isolationLevel,
  });
}
