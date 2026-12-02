export type PermissionDefinition = {
  code: string;
  module: string;
  action: string;
  description: string;
};

export const PERMISSIONS = {
  // User
  USER_VIEW: "user:view",
  USER_CREATE: "user:create",
  USER_EDIT: "user:edit",
  USER_DELETE: "user:delete",
  USER_MANAGE: "user:manage",

  // Role
  ROLE_VIEW: "role:view",
  ROLE_CREATE: "role:create",
  ROLE_EDIT: "role:edit",
  ROLE_DELETE: "role:delete",
  ROLE_MANAGE: "role:manage",

  // Permission
  PERMISSION_VIEW: "permission:view",
  PERMISSION_MANAGE: "permission:manage",

  // Setting
  SETTING_VIEW: "setting:view",
  SETTING_EDIT: "setting:edit",
  SETTING_MANAGE: "setting:manage",

  // Academic Session
  SESSION_VIEW: "session:view",
  SESSION_CREATE: "session:create",
  SESSION_EDIT: "session:edit",
  SESSION_DELETE: "session:delete",
  SESSION_MANAGE: "session:manage",

  // Class
  CLASS_VIEW: "class:view",
  CLASS_CREATE: "class:create",
  CLASS_EDIT: "class:edit",
  CLASS_DELETE: "class:delete",

  // Section
  SECTION_VIEW: "section:view",
  SECTION_CREATE: "section:create",
  SECTION_EDIT: "section:edit",
  SECTION_DELETE: "section:delete",

  // Subject
  SUBJECT_VIEW: "subject:view",
  SUBJECT_CREATE: "subject:create",
  SUBJECT_EDIT: "subject:edit",
  SUBJECT_DELETE: "subject:delete",

  // Admission
  ADMISSION_VIEW: "admission:view",
  ADMISSION_CREATE: "admission:create",
  ADMISSION_EDIT: "admission:edit",
  ADMISSION_DELETE: "admission:delete",
  ADMISSION_APPROVE: "admission:approve",
  ADMISSION_EXPORT: "admission:export",

  // Student
  STUDENT_VIEW: "student:view",
  STUDENT_CREATE: "student:create",
  STUDENT_EDIT: "student:edit",
  STUDENT_DELETE: "student:delete",
  STUDENT_EXPORT: "student:export",

  // Teacher
  TEACHER_VIEW: "teacher:view",
  TEACHER_CREATE: "teacher:create",
  TEACHER_EDIT: "teacher:edit",
  TEACHER_DELETE: "teacher:delete",
  TEACHER_EXPORT: "teacher:export",

  // Staff
  STAFF_VIEW: "staff:view",
  STAFF_CREATE: "staff:create",
  STAFF_EDIT: "staff:edit",
  STAFF_DELETE: "staff:delete",
  STAFF_EXPORT: "staff:export",

  // Parent
  PARENT_VIEW: "parent:view",
  PARENT_CREATE: "parent:create",
  PARENT_EDIT: "parent:edit",
  PARENT_DELETE: "parent:delete",

  // Enrollment
  ENROLLMENT_VIEW: "enrollment:view",
  ENROLLMENT_CREATE: "enrollment:create",
  ENROLLMENT_EDIT: "enrollment:edit",
  ENROLLMENT_DELETE: "enrollment:delete",

  // Attendance
  ATTENDANCE_VIEW: "attendance:view",
  ATTENDANCE_CREATE: "attendance:create",
  ATTENDANCE_EDIT: "attendance:edit",
  ATTENDANCE_EXPORT: "attendance:export",

  // Routine
  ROUTINE_VIEW: "routine:view",
  ROUTINE_CREATE: "routine:create",
  ROUTINE_EDIT: "routine:edit",
  ROUTINE_DELETE: "routine:delete",

  // Exam
  EXAM_VIEW: "exam:view",
  EXAM_CREATE: "exam:create",
  EXAM_EDIT: "exam:edit",
  EXAM_DELETE: "exam:delete",
  EXAM_PUBLISH: "exam:publish",

  // Mark
  MARK_VIEW: "mark:view",
  MARK_CREATE: "mark:create",
  MARK_EDIT: "mark:edit",
  MARK_DELETE: "mark:delete",

  // Result
  RESULT_VIEW: "result:view",
  RESULT_CREATE: "result:create",
  RESULT_PUBLISH: "result:publish",
  RESULT_EXPORT: "result:export",

  // Promotion
  PROMOTION_VIEW: "promotion:view",
  PROMOTION_CREATE: "promotion:create",
  PROMOTION_APPROVE: "promotion:approve",
  PROMOTION_MANAGE: "promotion:manage",

  // Fee
  FEE_VIEW: "fee:view",
  FEE_CREATE: "fee:create",
  FEE_EDIT: "fee:edit",
  FEE_DELETE: "fee:delete",
  FEE_MANAGE: "fee:manage",

  // Payment
  PAYMENT_VIEW: "payment:view",
  PAYMENT_CREATE: "payment:create",
  PAYMENT_EDIT: "payment:edit",
  PAYMENT_DELETE: "payment:delete",
  PAYMENT_EXPORT: "payment:export",

  // Discount
  DISCOUNT_VIEW: "discount:view",
  DISCOUNT_CREATE: "discount:create",
  DISCOUNT_EDIT: "discount:edit",
  DISCOUNT_DELETE: "discount:delete",
  DISCOUNT_APPROVE: "discount:approve",

  // Income
  INCOME_VIEW: "income:view",
  INCOME_CREATE: "income:create",
  INCOME_EDIT: "income:edit",
  INCOME_DELETE: "income:delete",
  INCOME_EXPORT: "income:export",

  // Expense
  EXPENSE_VIEW: "expense:view",
  EXPENSE_CREATE: "expense:create",
  EXPENSE_EDIT: "expense:edit",
  EXPENSE_DELETE: "expense:delete",
  EXPENSE_APPROVE: "expense:approve",
  EXPENSE_EXPORT: "expense:export",

  // Payroll
  PAYROLL_VIEW: "payroll:view",
  PAYROLL_CREATE: "payroll:create",
  PAYROLL_EDIT: "payroll:edit",
  PAYROLL_APPROVE: "payroll:approve",
  PAYROLL_EXPORT: "payroll:export",

  // Library
  LIBRARY_VIEW: "library:view",
  LIBRARY_CREATE: "library:create",
  LIBRARY_EDIT: "library:edit",
  LIBRARY_DELETE: "library:delete",
  LIBRARY_MANAGE: "library:manage",

  // Inventory
  INVENTORY_VIEW: "inventory:view",
  INVENTORY_CREATE: "inventory:create",
  INVENTORY_EDIT: "inventory:edit",
  INVENTORY_DELETE: "inventory:delete",
  INVENTORY_MANAGE: "inventory:manage",

  // Transport
  TRANSPORT_VIEW: "transport:view",
  TRANSPORT_CREATE: "transport:create",
  TRANSPORT_EDIT: "transport:edit",
  TRANSPORT_DELETE: "transport:delete",
  TRANSPORT_MANAGE: "transport:manage",

  // Notice
  NOTICE_VIEW: "notice:view",
  NOTICE_CREATE: "notice:create",
  NOTICE_EDIT: "notice:edit",
  NOTICE_DELETE: "notice:delete",
  NOTICE_PUBLISH: "notice:publish",

  // Event
  EVENT_VIEW: "event:view",
  EVENT_CREATE: "event:create",
  EVENT_EDIT: "event:edit",
  EVENT_DELETE: "event:delete",
  EVENT_PUBLISH: "event:publish",

  // Notification
  NOTIFICATION_VIEW: "notification:view",
  NOTIFICATION_CREATE: "notification:create",
  NOTIFICATION_MANAGE: "notification:manage",

  // Homework
  HOMEWORK_VIEW: "homework:view",
  HOMEWORK_CREATE: "homework:create",
  HOMEWORK_EDIT: "homework:edit",
  HOMEWORK_DELETE: "homework:delete",

  // Certificate
  CERTIFICATE_VIEW: "certificate:view",
  CERTIFICATE_CREATE: "certificate:create",
  CERTIFICATE_DELETE: "certificate:delete",
  CERTIFICATE_PRINT: "certificate:print",

  // Report
  REPORT_VIEW: "report:view",
  REPORT_EXPORT: "report:export",

  // Audit
  AUDIT_VIEW: "audit:view",
  AUDIT_EXPORT: "audit:export",

  // Backup
  BACKUP_VIEW: "backup:view",
  BACKUP_CREATE: "backup:create",
  BACKUP_MANAGE: "backup:manage",

  // CMS
  CMS_VIEW: "cms:view",
  CMS_CREATE: "cms:create",
  CMS_EDIT: "cms:edit",
  CMS_DELETE: "cms:delete",
  CMS_PUBLISH: "cms:publish",
} as const;

export type PermissionCode = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

const ACTION_VERBS: Record<string, string> = {
  view: "View",
  create: "Create",
  edit: "Edit",
  delete: "Delete",
  approve: "Approve",
  publish: "Publish",
  export: "Export",
  manage: "Manage",
  print: "Print",
};

const MODULE_LABELS: Record<string, string> = {
  user: "users",
  role: "roles",
  permission: "permissions",
  setting: "school settings",
  session: "academic sessions",
  class: "classes",
  section: "sections",
  subject: "subjects",
  admission: "admission applications",
  student: "students",
  teacher: "teachers",
  staff: "staff members",
  parent: "parents",
  enrollment: "enrollments",
  attendance: "attendance records",
  routine: "class routines",
  exam: "examinations",
  mark: "exam marks",
  result: "exam results",
  promotion: "student promotions",
  fee: "fee structures and dues",
  payment: "fee payments",
  discount: "fee discounts",
  income: "income records",
  expense: "expense records",
  payroll: "payroll and salaries",
  library: "library books and issues",
  inventory: "inventory items",
  transport: "transport vehicles and routes",
  notice: "notices",
  event: "events",
  notification: "notifications",
  homework: "homework assignments",
  certificate: "certificates",
  report: "reports",
  audit: "audit logs",
  backup: "system backups",
  cms: "website pages and gallery",
};

const uniqueCodes = Array.from(new Set(Object.values(PERMISSIONS)));

export const ALL_PERMISSIONS: PermissionDefinition[] = uniqueCodes.map((code) => {
  const [mod = "", act = ""] = code.split(":");
  const actionLabel = ACTION_VERBS[act] ?? act;
  const moduleLabel = MODULE_LABELS[mod] ?? mod;
  return {
    code,
    module: mod,
    action: act,
    description: `${actionLabel} ${moduleLabel}`,
  };
});

export const PERMISSIONS_BY_MODULE: Record<string, string[]> = ALL_PERMISSIONS.reduce<
  Record<string, string[]>
>((acc, perm) => {
  const existing = acc[perm.module] ?? [];
  existing.push(perm.code);
  acc[perm.module] = existing;
  return acc;
}, {});
