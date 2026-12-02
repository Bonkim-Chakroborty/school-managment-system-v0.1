import { PERMISSIONS, PERMISSIONS_BY_MODULE } from "./permissions";

export type DefaultRoleDefinition = {
  name: string;
  nameBn: string;
  description: string;
  isSystem: boolean;
  permissionCodes: string[] | "*"; // "*" means all permissions
};

function modulePermissions(moduleName: string): string[] {
  return PERMISSIONS_BY_MODULE[moduleName] ?? [];
}

export const DEFAULT_ROLES: DefaultRoleDefinition[] = [
  {
    name: "Super Admin",
    nameBn: "সুপার অ্যাডমিন",
    description: "Full unrestricted access to all system modules and settings",
    isSystem: true,
    permissionCodes: "*",
  },
  {
    name: "Admission Officer",
    nameBn: "ভর্তি কর্মকর্তা",
    description: "Manages admission applications and student onboarding",
    isSystem: true,
    permissionCodes: [
      ...modulePermissions("admission"),
      PERMISSIONS.STUDENT_VIEW,
      PERMISSIONS.STUDENT_CREATE,
      PERMISSIONS.STUDENT_EDIT,
      PERMISSIONS.STUDENT_EXPORT,
      PERMISSIONS.CLASS_VIEW,
      PERMISSIONS.SECTION_VIEW,
      PERMISSIONS.NOTICE_VIEW,
      PERMISSIONS.REPORT_VIEW,
      PERMISSIONS.REPORT_EXPORT,
    ],
  },
  {
    name: "Exam Controller",
    nameBn: "পরীক্ষা নিয়ন্ত্রক",
    description: "Manages examinations, marks, results, promotions, and certificates",
    isSystem: true,
    permissionCodes: [
      ...modulePermissions("exam"),
      ...modulePermissions("mark"),
      ...modulePermissions("result"),
      ...modulePermissions("promotion"),
      PERMISSIONS.CLASS_VIEW,
      PERMISSIONS.SECTION_VIEW,
      PERMISSIONS.SUBJECT_VIEW,
      PERMISSIONS.STUDENT_VIEW,
      PERMISSIONS.TEACHER_VIEW,
      PERMISSIONS.ROUTINE_VIEW,
      PERMISSIONS.REPORT_VIEW,
      PERMISSIONS.REPORT_EXPORT,
      PERMISSIONS.CERTIFICATE_VIEW,
      PERMISSIONS.CERTIFICATE_CREATE,
      PERMISSIONS.CERTIFICATE_PRINT,
    ],
  },
  {
    name: "Accounts Officer",
    nameBn: "হিসাবরক্ষক",
    description: "Manages fees, payments, discounts, accounts, and payroll",
    isSystem: true,
    permissionCodes: [
      ...modulePermissions("fee"),
      ...modulePermissions("payment"),
      ...modulePermissions("discount"),
      ...modulePermissions("income"),
      ...modulePermissions("expense"),
      ...modulePermissions("payroll"),
      PERMISSIONS.STUDENT_VIEW,
      PERMISSIONS.CLASS_VIEW,
      PERMISSIONS.SECTION_VIEW,
      PERMISSIONS.REPORT_VIEW,
      PERMISSIONS.REPORT_EXPORT,
    ],
  },
  {
    name: "Teacher",
    nameBn: "শিক্ষক",
    description: "Manages attendance, marks entry, and homework for assigned classes",
    isSystem: true,
    permissionCodes: [
      PERMISSIONS.ATTENDANCE_VIEW,
      PERMISSIONS.ATTENDANCE_CREATE,
      PERMISSIONS.ATTENDANCE_EDIT,
      PERMISSIONS.MARK_VIEW,
      PERMISSIONS.MARK_CREATE,
      PERMISSIONS.MARK_EDIT,
      ...modulePermissions("homework"),
      PERMISSIONS.STUDENT_VIEW,
      PERMISSIONS.CLASS_VIEW,
      PERMISSIONS.SECTION_VIEW,
      PERMISSIONS.SUBJECT_VIEW,
      PERMISSIONS.ROUTINE_VIEW,
      PERMISSIONS.NOTICE_VIEW,
    ],
  },
  {
    name: "Librarian",
    nameBn: "গ্রন্থাগারিক",
    description: "Manages library catalog, book issues, and returns",
    isSystem: true,
    permissionCodes: [
      ...modulePermissions("library"),
      PERMISSIONS.STUDENT_VIEW,
      PERMISSIONS.TEACHER_VIEW,
      PERMISSIONS.REPORT_VIEW,
    ],
  },
  {
    name: "Transport Manager",
    nameBn: "পরিবহন ব্যবস্থাপক",
    description: "Manages school vehicles, transport routes, stops, and assignments",
    isSystem: true,
    permissionCodes: [
      ...modulePermissions("transport"),
      PERMISSIONS.STUDENT_VIEW,
      PERMISSIONS.REPORT_VIEW,
    ],
  },
  {
    name: "Student",
    nameBn: "শিক্ষার্থী",
    description: "Student portal access for attendance, results, homework, and fees",
    isSystem: true,
    permissionCodes: [
      PERMISSIONS.STUDENT_VIEW,
      PERMISSIONS.ATTENDANCE_VIEW,
      PERMISSIONS.RESULT_VIEW,
      PERMISSIONS.HOMEWORK_VIEW,
      PERMISSIONS.FEE_VIEW,
      PERMISSIONS.PAYMENT_VIEW,
      PERMISSIONS.ROUTINE_VIEW,
      PERMISSIONS.NOTICE_VIEW,
    ],
  },
  {
    name: "Parent",
    nameBn: "অভিভাবক",
    description: "Parent portal access for monitoring children's academic progress and fees",
    isSystem: true,
    permissionCodes: [
      PERMISSIONS.STUDENT_VIEW,
      PERMISSIONS.ATTENDANCE_VIEW,
      PERMISSIONS.RESULT_VIEW,
      PERMISSIONS.HOMEWORK_VIEW,
      PERMISSIONS.FEE_VIEW,
      PERMISSIONS.PAYMENT_VIEW,
      PERMISSIONS.ROUTINE_VIEW,
      PERMISSIONS.NOTICE_VIEW,
    ],
  },
];
