import { format as dateFnsFormat, isValid, parseISO } from "date-fns";

const CURRENCY_SYMBOLS: Record<string, string> = {
  BDT: "৳",
  USD: "$",
  EUR: "€",
  GBP: "£",
};

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

function toValidDate(date: Date | string): Date {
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

export function formatCurrency(amount: number, currency = "BDT"): string {
  const symbol = CURRENCY_SYMBOLS[currency] ?? currency;
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${symbol} ${formatted}`;
}

export function formatDate(date: Date | string, format = "dd/MM/yyyy"): string {
  return dateFnsFormat(toValidDate(date), format);
}

export function formatDateTime(date: Date | string): string {
  return dateFnsFormat(toValidDate(date), "dd/MM/yyyy HH:mm");
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatPercentage(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}%`;
}

export function toBanglaNumber(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => {
    const index = Number(digit);
    return BANGLA_DIGITS[index] ?? digit;
  });
}

export function toEnglishNumber(value: string): string {
  return value.replace(/[০-৯]/g, (char) => {
    const index = BANGLA_DIGITS.indexOf(char as (typeof BANGLA_DIGITS)[number]);
    return index >= 0 ? String(index) : char;
  });
}
