import { Prisma } from "@prisma/client";
import { ZodError } from "zod";
import { AppError } from "./app-error";

export type SerializedError = {
  message: string;
  code: string;
  statusCode: number;
  details?: unknown;
};

export function serializeError(error: unknown): SerializedError {
  if (error instanceof AppError) {
    return {
      message: error.message,
      code: error.code,
      statusCode: error.statusCode,
      details: error.details,
    };
  }

  if (error instanceof ZodError) {
    return {
      message: "Validation failed",
      code: "VALIDATION_ERROR",
      statusCode: 422,
      details: error.flatten(),
    };
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return {
        message: "A record with this value already exists",
        code: "DUPLICATE",
        statusCode: 409,
        details: error.meta,
      };
    }
    if (error.code === "P2025") {
      return {
        message: "Record not found",
        code: "NOT_FOUND",
        statusCode: 404,
      };
    }
  }

  return {
    message: "Internal server error",
    code: "INTERNAL_ERROR",
    statusCode: 500,
  };
}

export function logError(error: unknown, context?: string): void {
  if (process.env.NODE_ENV !== "test") {
    // eslint-disable-next-line no-console
    console.error(`[Error${context ? `: ${context}` : ""}]`, error);
  }
}
