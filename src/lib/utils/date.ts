import {
  addDays as dateFnsAddDays,
  addMonths as dateFnsAddMonths,
  endOfDay as dateFnsEndOfDay,
  isAfter,
  isBefore,
  isValid,
  parseISO,
  startOfDay as dateFnsStartOfDay,
} from "date-fns";

function normalizeDate(date: Date | string): Date {
  const parsed = typeof date === "string" ? parseISO(date) : date;
  if (isValid(parsed)) {
    return parsed;
  }
  const fallback = new Date(date);
  if (isValid(fallback)) {
    return fallback;
  }
  throw new Error(`Invalid date value: ${String(date)}`);
}

export function startOfDay(date: Date | string): Date {
  return dateFnsStartOfDay(normalizeDate(date));
}

export function endOfDay(date: Date | string): Date {
  return dateFnsEndOfDay(normalizeDate(date));
}

export function isDateInRange(
  date: Date | string,
  from: Date | string,
  to: Date | string
): boolean {
  const target = normalizeDate(date);
  const start = startOfDay(from);
  const end = endOfDay(to);
  return !isBefore(target, start) && !isAfter(target, end);
}

export function addDays(date: Date | string, amount: number): Date {
  return dateFnsAddDays(normalizeDate(date), amount);
}

export function addMonths(date: Date | string, amount: number): Date {
  return dateFnsAddMonths(normalizeDate(date), amount);
}

export function getCurrentAcademicYear(referenceDate = new Date()): {
  start: number;
  end: number;
} {
  const year = referenceDate.getFullYear();
  return {
    start: year,
    end: year + 1,
  };
}
