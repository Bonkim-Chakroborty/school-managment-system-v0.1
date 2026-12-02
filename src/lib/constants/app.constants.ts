export const APP_NAME = "School Management System";
export const DEFAULT_PAGE_SIZE = 20;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
export const PAYMENT_METHODS = [
  "CASH",
  "BKASH",
  "NAGAD",
  "ROCKET",
  "BANK_TRANSFER",
  "CHEQUE",
  "ONLINE",
] as const;
export const ATTENDANCE_STATUSES = [
  "PRESENT",
  "ABSENT",
  "LATE",
  "LEAVE",
  "HALF_DAY",
] as const;
export const EXAM_TYPES = [
  "FIRST_TERM",
  "SECOND_TERM",
  "ANNUAL",
  "HALF_YEARLY",
  "TEST",
  "MODEL_TEST",
  "FINAL",
] as const;
