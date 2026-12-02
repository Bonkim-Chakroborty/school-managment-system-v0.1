export type Language = "en" | "bn";

export const MODULE_KEYS = [
  "sessions",
  "classes",
  "sections",
  "subjects",
  "routine",
  "students",
  "teachers",
  "staff",
  "admissions",
  "exams",
  "marks",
  "results",
  "promotion",
  "fee-structure",
  "fee-collection",
  "payments",
  "accounts",
  "payroll",
  "library",
  "inventory",
  "transport",
  "notices",
  "events",
  "homework",
  "users",
  "roles",
  "settings",
  "audit-logs",
  "backup",
] as const;

export type ModulePageKey = (typeof MODULE_KEYS)[number];

export function isModulePageKey(key: string): key is ModulePageKey {
  return (MODULE_KEYS as readonly string[]).includes(key);
}

export interface ModulePlaceholderTranslation {
  title: string;
  batch: string;
  scheduled: string;
  pending: string;
  desc: string;
  back: string;
}

export interface Dictionary {
  sidebar: {
    schoolName: string;
    theme: string;
    logout: string;
    logoutTitle: string;
    expandSidebar: string;
    collapseSidebar: string;
    sections: {
      main: string;
      academic: string;
      people: string;
      exams: string;
      finance: string;
      resources: string;
      communication: string;
      system: string;
    };
    items: {
      dashboard: string;
      sessions: string;
      classes: string;
      sections: string;
      subjects: string;
      routine: string;
      students: string;
      teachers: string;
      staff: string;
      admissions: string;
      exams: string;
      marks: string;
      results: string;
      promotion: string;
      feeStructure: string;
      feeCollection: string;
      payments: string;
      accounts: string;
      payroll: string;
      library: string;
      inventory: string;
      transport: string;
      notices: string;
      events: string;
      homework: string;
      users: string;
      roles: string;
      settings: string;
      auditLogs: string;
      backup: string;
    };
  };
  header: {
    home: string;
    account: string;
    profile: string;
    logout: string;
    superAdmin: string;
    light: string;
    dark: string;
    system: string;
    language: string;
    english: string;
    bangla: string;
    openMenu: string;
    selectTheme: string;
    selectLanguage: string;
    breadcrumbs: Record<string, string>;
  };
  dashboard: {
    title: string;
    welcome: string;
    subtitle: string;
    note: string;
    foundationBody: string;
    stats: {
      students: { label: string; value: string; caption: string };
      teachers: { label: string; value: string; caption: string };
      fees: { label: string; value: string; caption: string };
    };
  };
  pages: {
    dashboard: {
      title: string;
      subtitle: string;
      welcome: string;
      note: string;
      foundationBody: string;
    };
    landing: {
      schoolName: string;
      navOverview: string;
      navModules: string;
      navDashboard: string;
      openDashboard: string;
      kicker: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryLink: string;
      pillarsTitle: string;
      pillarsSubtitle: string;
      pillars: {
        academic: { title: string; description: string };
        lifecycle: { title: string; description: string };
        finance: { title: string; description: string };
        governance: { title: string; description: string };
      };
      footerLeft: string;
      footerRight: string;
    };
    notFound: {
      title: string;
      description: string;
      hint: string;
      openDashboard: string;
      backHome: string;
    };
    error: {
      title: string;
      description: string;
      fallbackMessage: string;
      goHome: string;
      tryAgain: string;
    };
  } & Record<ModulePageKey, ModulePlaceholderTranslation>;
  auth: {
    loginTitle: string;
    loginSubtitle: string;
    portalBadge: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    signInButton: string;
    signingIn: string;
    invalidCredentials: string;
    unexpectedError: string;
    emailRequired: string;
    emailInvalid: string;
    passwordRequired: string;
    loginSuccess: string;
    backToHome: string;
    signedInAs: string;
    roleLabel: string;
    signingOut: string;
  };
}

export const en: Dictionary = {
  sidebar: {
    schoolName: "Demo High School",
    theme: "Theme",
    logout: "Logout",
    logoutTitle: "Authentication will be enabled in Batch 02",
    expandSidebar: "Expand sidebar",
    collapseSidebar: "Collapse sidebar",
    sections: {
      main: "Main",
      academic: "Academic",
      people: "People",
      exams: "Exams",
      finance: "Finance",
      resources: "Resources",
      communication: "Communication",
      system: "System",
    },
    items: {
      dashboard: "Dashboard",
      sessions: "Sessions",
      classes: "Classes",
      sections: "Sections",
      subjects: "Subjects",
      routine: "Routine",
      students: "Students",
      teachers: "Teachers",
      staff: "Staff",
      admissions: "Admissions",
      exams: "Exams",
      marks: "Marks Entry",
      results: "Results",
      promotion: "Promotion",
      feeStructure: "Fee Structure",
      feeCollection: "Fee Collection",
      payments: "Payments",
      accounts: "Accounts",
      payroll: "Payroll",
      library: "Library",
      inventory: "Inventory",
      transport: "Transport",
      notices: "Notices",
      events: "Events",
      homework: "Homework",
      users: "Users",
      roles: "Roles",
      settings: "Settings",
      auditLogs: "Audit Logs",
      backup: "Backup",
    },
  },
  header: {
    home: "Home",
    account: "Account",
    profile: "Profile",
    logout: "Logout",
    superAdmin: "Super Admin",
    light: "Light",
    dark: "Dark",
    system: "System",
    language: "Language",
    english: "English",
    bangla: "বাংলা",
    openMenu: "Open navigation menu",
    selectTheme: "Select theme",
    selectLanguage: "Select language",
    breadcrumbs: {
      dashboard: "Dashboard",
      sessions: "Sessions",
      classes: "Classes",
      sections: "Sections",
      subjects: "Subjects",
      routine: "Routine",
      students: "Students",
      teachers: "Teachers",
      staff: "Staff",
      admissions: "Admissions",
      exams: "Exams",
      marks: "Marks Entry",
      results: "Results",
      promotion: "Promotion",
      "fee-structure": "Fee Structure",
      "fee-collection": "Fee Collection",
      payments: "Payments",
      accounts: "Accounts",
      payroll: "Payroll",
      library: "Library",
      inventory: "Inventory",
      transport: "Transport",
      notices: "Notices",
      events: "Events",
      homework: "Homework",
      users: "Users",
      roles: "Roles",
      settings: "Settings",
      "audit-logs": "Audit Logs",
      backup: "Backup",
    },
  },
  dashboard: {
    title: "Dashboard",
    welcome: "Welcome to the Dashboard",
    subtitle: "School Management System administrative workspace",
    note: "Batch 01 foundation. Business modules arrive in later batches.",
    foundationBody:
      "The complete database schema, default role permissions, Bangladesh grading scale, shared utilities, and dashboard shell are configured and ready for Batch 02 authentication and RBAC enforcement.",
    stats: {
      students: {
        label: "Students",
        value: "0",
        caption: "Active enrollments across sessions",
      },
      teachers: {
        label: "Teachers",
        value: "0",
        caption: "Faculty assigned to classes & subjects",
      },
      fees: {
        label: "Fees",
        value: "৳ 0.00",
        caption: "Collected receipts in current cycle",
      },
    },
  },
  pages: {
    dashboard: {
      title: "Dashboard",
      subtitle: "School Management System administrative workspace",
      welcome: "Welcome to the Dashboard",
      note: "Batch 01 foundation. Business modules arrive in later batches.",
      foundationBody:
        "The complete database schema, default role permissions, Bangladesh grading scale, shared utilities, and dashboard shell are configured and ready for Batch 02 authentication and RBAC enforcement.",
    },
    landing: {
      schoolName: "Demo High School",
      navOverview: "Overview",
      navModules: "Modules",
      navDashboard: "Dashboard",
      openDashboard: "Open Dashboard",
      kicker: "Demo High School · ডেমো উচ্চ বিদ্যালয়",
      headline: "Unified Academic & Campus Administration",
      subheadline:
        "A structured School Management System covering admissions, student enrollments, examinations, fee collection, library, transport, and institutional reporting.",
      primaryCta: "Enter Administration Shell",
      secondaryLink: "Login coming soon — preview dashboard shell",
      pillarsTitle: "Core Institutional Pillars",
      pillarsSubtitle:
        "Foundation schema and modular architecture prepared for Batch 02 through Batch 17 feature rollouts.",
      pillars: {
        academic: {
          title: "Academic Structure",
          description:
            "Sessions, classes, sections, subjects, and weekly timetables organized cleanly.",
        },
        lifecycle: {
          title: "Student Lifecycle",
          description:
            "Admissions, immutable session enrollments, attendance tracking, and promotions.",
        },
        finance: {
          title: "Exams & Finance",
          description:
            "Marks entry, GPA grading scales, fee structures, receipts, and payroll.",
        },
        governance: {
          title: "Role-Based Governance",
          description:
            "Nine institutional roles with granular module permissions and audit trails.",
        },
      },
      footerLeft: "Demo High School · School Management System",
      footerRight: "Academic Year 2025–2026",
    },
    notFound: {
      title: "404 — Page Not Found",
      description:
        "The page you requested does not exist or has not been wired yet.",
      hint: "Check the URL or return to the main portal.",
      openDashboard: "Open Dashboard",
      backHome: "Back to Home",
    },
    error: {
      title: "Something went wrong",
      description:
        "An unexpected error interrupted this page. You can retry or return home.",
      fallbackMessage: "An unexpected application error occurred.",
      goHome: "Go home",
      tryAgain: "Try again",
    },
    sessions: {
      title: "Academic Sessions",
      batch: "Batch 04",
      scheduled: "Scheduled for Batch 04",
      pending: "Academic Sessions Module Pending",
      desc: "Academic year management will be implemented in Batch 04. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    classes: {
      title: "Classes",
      batch: "Batch 04",
      scheduled: "Scheduled for Batch 04",
      pending: "Classes Module Pending",
      desc: "Class configuration will be implemented in Batch 04. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    sections: {
      title: "Sections",
      batch: "Batch 04",
      scheduled: "Scheduled for Batch 04",
      pending: "Sections Module Pending",
      desc: "Class section management will be implemented in Batch 04. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    subjects: {
      title: "Subjects",
      batch: "Batch 04",
      scheduled: "Scheduled for Batch 04",
      pending: "Subjects Module Pending",
      desc: "Subject catalog and assignments will be implemented in Batch 04. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    routine: {
      title: "Class Routine",
      batch: "Batch 09",
      scheduled: "Scheduled for Batch 09",
      pending: "Class Routine Module Pending",
      desc: "Timetable and routine scheduling will be implemented in Batch 09. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    students: {
      title: "Students",
      batch: "Batch 07",
      scheduled: "Scheduled for Batch 07",
      pending: "Students Module Pending",
      desc: "Student directory and profiles will be implemented in Batch 07. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    teachers: {
      title: "Teachers",
      batch: "Batch 05",
      scheduled: "Scheduled for Batch 05",
      pending: "Teachers Module Pending",
      desc: "Teacher directory and assignments will be implemented in Batch 05. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    staff: {
      title: "Staff",
      batch: "Batch 05",
      scheduled: "Scheduled for Batch 05",
      pending: "Staff Module Pending",
      desc: "Staff management will be implemented in Batch 05. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    admissions: {
      title: "Admissions",
      batch: "Batch 06",
      scheduled: "Scheduled for Batch 06",
      pending: "Admissions Module Pending",
      desc: "Admission applications and onboarding will be implemented in Batch 06. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    exams: {
      title: "Exams",
      batch: "Batch 10",
      scheduled: "Scheduled for Batch 10",
      pending: "Exams Module Pending",
      desc: "Examination setup and schedules will be implemented in Batch 10. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    marks: {
      title: "Marks Entry",
      batch: "Batch 10",
      scheduled: "Scheduled for Batch 10",
      pending: "Marks Entry Module Pending",
      desc: "Subject marks entry will be implemented in Batch 10. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    results: {
      title: "Results",
      batch: "Batch 10",
      scheduled: "Scheduled for Batch 10",
      pending: "Results Module Pending",
      desc: "GPA calculation and result publishing will be implemented in Batch 10. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    promotion: {
      title: "Promotion",
      batch: "Batch 11",
      scheduled: "Scheduled for Batch 11",
      pending: "Promotion Module Pending",
      desc: "Student promotion and graduation batches will be implemented in Batch 11. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    "fee-structure": {
      title: "Fee Structure",
      batch: "Batch 12",
      scheduled: "Scheduled for Batch 12",
      pending: "Fee Structure Module Pending",
      desc: "Class fee structures will be implemented in Batch 12. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    "fee-collection": {
      title: "Fee Collection",
      batch: "Batch 12",
      scheduled: "Scheduled for Batch 12",
      pending: "Fee Collection Module Pending",
      desc: "Fee due generation and collection will be implemented in Batch 12. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    payments: {
      title: "Payments",
      batch: "Batch 12",
      scheduled: "Scheduled for Batch 12",
      pending: "Payments Module Pending",
      desc: "Fee payment receipts and history will be implemented in Batch 12. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    accounts: {
      title: "Accounts",
      batch: "Batch 13",
      scheduled: "Scheduled for Batch 13",
      pending: "Accounts Module Pending",
      desc: "Income and expense ledger will be implemented in Batch 13. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    payroll: {
      title: "Payroll",
      batch: "Batch 13",
      scheduled: "Scheduled for Batch 13",
      pending: "Payroll Module Pending",
      desc: "Salary structures and payroll processing will be implemented in Batch 13. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    library: {
      title: "Library",
      batch: "Batch 14",
      scheduled: "Scheduled for Batch 14",
      pending: "Library Module Pending",
      desc: "Book catalog and issue tracking will be implemented in Batch 14. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    inventory: {
      title: "Inventory",
      batch: "Batch 14",
      scheduled: "Scheduled for Batch 14",
      pending: "Inventory Module Pending",
      desc: "Stock and asset tracking will be implemented in Batch 14. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    transport: {
      title: "Transport",
      batch: "Batch 14",
      scheduled: "Scheduled for Batch 14",
      pending: "Transport Module Pending",
      desc: "Vehicles, routes, and student transport will be implemented in Batch 14. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    notices: {
      title: "Notices",
      batch: "Batch 15",
      scheduled: "Scheduled for Batch 15",
      pending: "Notices Module Pending",
      desc: "School announcements and notices will be implemented in Batch 15. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    events: {
      title: "Events",
      batch: "Batch 15",
      scheduled: "Scheduled for Batch 15",
      pending: "Events Module Pending",
      desc: "Academic and campus events calendar will be implemented in Batch 15. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    homework: {
      title: "Homework",
      batch: "Batch 15",
      scheduled: "Scheduled for Batch 15",
      pending: "Homework Module Pending",
      desc: "Homework assignments and submissions will be implemented in Batch 15. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    users: {
      title: "Users",
      batch: "Batch 03",
      scheduled: "Scheduled for Batch 03",
      pending: "Users Module Pending",
      desc: "User account management will be implemented in Batch 03. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    roles: {
      title: "Roles & Permissions",
      batch: "Batch 03",
      scheduled: "Scheduled for Batch 03",
      pending: "Roles & Permissions Module Pending",
      desc: "Role and permission administration will be implemented in Batch 03. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    settings: {
      title: "School Settings",
      batch: "Batch 03",
      scheduled: "Scheduled for Batch 03",
      pending: "School Settings Module Pending",
      desc: "Institution settings will be implemented in Batch 03. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    "audit-logs": {
      title: "Audit Logs",
      batch: "Batch 03",
      scheduled: "Scheduled for Batch 03",
      pending: "Audit Logs Module Pending",
      desc: "System audit trail viewer will be implemented in Batch 03. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
    backup: {
      title: "Backup",
      batch: "Batch 17",
      scheduled: "Scheduled for Batch 17",
      pending: "Backup Module Pending",
      desc: "Database and storage backup management will be implemented in Batch 17. Batch 01 provides the database schema, permissions, and navigation shell.",
      back: "Back to Dashboard",
    },
  },
  auth: {
    loginTitle: "Sign in to your account",
    loginSubtitle: "Enter your institutional credentials to access the portal.",
    portalBadge: "Administration & Academic Portal",
    emailLabel: "Email address",
    emailPlaceholder: "admin@school.local",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter your password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    signInButton: "Sign In",
    signingIn: "Signing in...",
    invalidCredentials: "Invalid email or password, or your account is inactive.",
    unexpectedError: "Unable to sign in right now. Please try again.",
    emailRequired: "Email address is required.",
    emailInvalid: "Please enter a valid email address.",
    passwordRequired: "Password is required.",
    loginSuccess: "Signed in successfully.",
    backToHome: "Back to home",
    signedInAs: "Signed in as",
    roleLabel: "Role",
    signingOut: "Signing out...",
  },
};

export const bn: Dictionary = {
  sidebar: {
    schoolName: "ডেমো উচ্চ বিদ্যালয়",
    theme: "থিম",
    logout: "লগআউট",
    logoutTitle: "অথেনটিকেশন ব্যাচ ০২-এ যুক্ত করা হবে",
    expandSidebar: "সাইডবার প্রসারিত করুন",
    collapseSidebar: "সাইডবার সংকুচিত করুন",
    sections: {
      main: "মূল মেনু",
      academic: "একাডেমিক",
      people: "জনবল ও শিক্ষার্থী",
      exams: "পরীক্ষা",
      finance: "অর্থ ও হিসাব",
      resources: "রিসোর্স",
      communication: "যোগাযোগ",
      system: "সিস্টেম",
    },
    items: {
      dashboard: "ড্যাশবোর্ড",
      sessions: "শিক্ষাবর্ষ",
      classes: "শ্রেণি",
      sections: "শাখা",
      subjects: "বিষয়",
      routine: "রুটিন",
      students: "শিক্ষার্থী",
      teachers: "শিক্ষক",
      staff: "কর্মচারী",
      admissions: "ভর্তি",
      exams: "পরীক্ষা",
      marks: "নম্বর এন্ট্রি",
      results: "ফলাফল",
      promotion: "উত্তীর্ণকরণ",
      feeStructure: "ফি কাঠামো",
      feeCollection: "ফি আদায়",
      payments: "পেমেন্ট",
      accounts: "হিসাবরক্ষণ",
      payroll: "বেতন-ভাতা",
      library: "গ্রন্থাগার",
      inventory: "ইনভেন্টরি",
      transport: "পরিবহন",
      notices: "নোটিশ",
      events: "ইভেন্ট",
      homework: "বাড়ির কাজ",
      users: "ব্যবহারকারী",
      roles: "রোল ও অনুমতি",
      settings: "সেটিংস",
      auditLogs: "অডিট লগ",
      backup: "ব্যাকআপ",
    },
  },
  header: {
    home: "হোম",
    account: "অ্যাকাউন্ট",
    profile: "প্রোফাইল",
    logout: "লগআউট",
    superAdmin: "সুপার অ্যাডমিন",
    light: "লাইট",
    dark: "ডার্ক",
    system: "সিস্টেম",
    language: "ভাষা",
    english: "English",
    bangla: "বাংলা",
    openMenu: "নেভিগেশন মেনু খুলুন",
    selectTheme: "থিম নির্বাচন করুন",
    selectLanguage: "ভাষা নির্বাচন করুন",
    breadcrumbs: {
      dashboard: "ড্যাশবোর্ড",
      sessions: "শিক্ষাবর্ষ",
      classes: "শ্রেণি",
      sections: "শাখা",
      subjects: "বিষয়",
      routine: "রুটিন",
      students: "শিক্ষার্থী",
      teachers: "শিক্ষক",
      staff: "কর্মচারী",
      admissions: "ভর্তি",
      exams: "পরীক্ষা",
      marks: "নম্বর এন্ট্রি",
      results: "ফলাফল",
      promotion: "উত্তীর্ণকরণ",
      "fee-structure": "ফি কাঠামো",
      "fee-collection": "ফি আদায়",
      payments: "পেমেন্ট",
      accounts: "হিসাবরক্ষণ",
      payroll: "বেতন-ভাতা",
      library: "গ্রন্থাগার",
      inventory: "ইনভেন্টরি",
      transport: "পরিবহন",
      notices: "নোটিশ",
      events: "ইভেন্ট",
      homework: "বাড়ির কাজ",
      users: "ব্যবহারকারী",
      roles: "রোল ও অনুমতি",
      settings: "সেটিংস",
      "audit-logs": "অডিট লগ",
      backup: "ব্যাকআপ",
    },
  },
  dashboard: {
    title: "ড্যাশবোর্ড",
    welcome: "ড্যাশবোর্ডে স্বাগতম",
    subtitle: "স্কুল ম্যানেজমেন্ট সিস্টেম প্রশাসনিক কর্মক্ষেত্র",
    note: "ব্যাচ ০১ ফাউন্ডেশন। পরবর্তী ব্যাচে ব্যবসায়িক মডিউল আসবে।",
    foundationBody:
      "সম্পূর্ণ ডাটাবেস স্কিমা, ডিফল্ট রোল পারমিশন, বাংলাদেশ গ্রেডিং স্কেল, শেয়ার্ড ইউটিলিটি এবং ড্যাশবোর্ড শেল কনফিগার করা হয়েছে এবং ব্যাচ ০২ অথেনটিকেশন ও RBAC এনফোর্সমেন্টের জন্য প্রস্তুত।",
    stats: {
      students: {
        label: "শিক্ষার্থী",
        value: "০",
        caption: "শিক্ষাবর্ষ জুড়ে সক্রিয় ভর্তি",
      },
      teachers: {
        label: "শিক্ষক",
        value: "০",
        caption: "শ্রেণি ও বিষয়ে নিযুক্ত শিক্ষক",
      },
      fees: {
        label: "ফি আদায়",
        value: "৳ ০.০০",
        caption: "চলতি চক্রে সংগৃহীত রসিদ",
      },
    },
  },
  pages: {
    dashboard: {
      title: "ড্যাশবোর্ড",
      subtitle: "স্কুল ম্যানেজমেন্ট সিস্টেম প্রশাসনিক কর্মক্ষেত্র",
      welcome: "ড্যাশবোর্ডে স্বাগতম",
      note: "ব্যাচ ০১ ফাউন্ডেশন। পরবর্তী ব্যাচে ব্যবসায়িক মডিউল আসবে।",
      foundationBody:
        "সম্পূর্ণ ডাটাবেস স্কিমা, ডিফল্ট রোল পারমিশন, বাংলাদেশ গ্রেডিং স্কেল, শেয়ার্ড ইউটিলিটি এবং ড্যাশবোর্ড শেল কনফিগার করা হয়েছে এবং ব্যাচ ০২ অথেনটিকেশন ও RBAC এনফোর্সমেন্টের জন্য প্রস্তুত।",
    },
    landing: {
      schoolName: "ডেমো উচ্চ বিদ্যালয়",
      navOverview: "সংক্ষিপ্ত বিবরণ",
      navModules: "মডিউলসমূহ",
      navDashboard: "ড্যাশবোর্ড",
      openDashboard: "ড্যাশবোর্ড খুলুন",
      kicker: "ডেমো উচ্চ বিদ্যালয় · Demo High School",
      headline: "সমন্বিত একাডেমিক ও ক্যাম্পাস ব্যবস্থাপনা",
      subheadline:
        "ভর্তি, শিক্ষার্থী নিবন্ধন, পরীক্ষা, ফি আদায়, গ্রন্থাগার, পরিবহন এবং প্রাতিষ্ঠানিক প্রতিবেদনসহ একটি সুসংগঠিত স্কুল ম্যানেজমেন্ট সিস্টেম।",
      primaryCta: "প্রশাসনিক প্যানেলে প্রবেশ করুন",
      secondaryLink: "লগইন শীঘ্রই আসছে — ড্যাশবোর্ড শেল দেখুন",
      pillarsTitle: "মূল প্রাতিষ্ঠানিক স্তম্ভসমূহ",
      pillarsSubtitle:
        "ব্যাচ ০২ থেকে ব্যাচ ১৭ পর্যন্ত ফিচার সংযোজনের জন্য ফাউন্ডেশন স্কিমা ও মডিউলার আর্কিটেকচার প্রস্তুত।",
      pillars: {
        academic: {
          title: "একাডেমিক কাঠামো",
          description:
            "শিক্ষাবর্ষ, শ্রেণি, শাখা, বিষয় এবং সাপ্তাহিক রুটিন সুশৃঙ্খলভাবে পরিচালিত।",
        },
        lifecycle: {
          title: "শিক্ষার্থী জীবনচক্র",
          description:
            "ভর্তি আবেদন, অপরিবর্তনীয় সেশন এনরোলমেন্ট, উপস্থিতি ও উত্তীর্ণকরণ।",
        },
        finance: {
          title: "পরীক্ষা ও অর্থব্যবস্থা",
          description:
            "নম্বর এন্ট্রি, জিপিএ গ্রেডিং স্কেল, ফি কাঠামো, রসিদ এবং বেতন-ভাতা।",
        },
        governance: {
          title: "রোল-ভিত্তিক নিয়ন্ত্রণ",
          description:
            "নয়টি প্রাতিষ্ঠানিক রোল, সূক্ষ্ম মডিউল অনুমতি এবং পূর্ণ অডিট লগ।",
        },
      },
      footerLeft: "ডেমো উচ্চ বিদ্যালয় · স্কুল ম্যানেজমেন্ট সিস্টেম",
      footerRight: "শিক্ষাবর্ষ ২০২৫–২০২৬",
    },
    notFound: {
      title: "৪০৪ — পৃষ্ঠা পাওয়া যায়নি",
      description:
        "আপনার অনুরোধকৃত পৃষ্ঠাটি বিদ্যমান নয় অথবা এখনো যুক্ত করা হয়নি।",
      hint: "ইউআরএল যাচাই করুন অথবা মূল পোর্টালে ফিরে যান।",
      openDashboard: "ড্যাশবোর্ড খুলুন",
      backHome: "হোমে ফিরে যান",
    },
    error: {
      title: "কিছু একটা সমস্যা হয়েছে",
      description:
        "একটি অপ্রত্যাশিত ত্রুটির কারণে এই পৃষ্ঠাটি লোড হয়নি। আপনি আবার চেষ্টা করতে পারেন বা হোমে ফিরতে পারেন।",
      fallbackMessage: "একটি অপ্রত্যাশিত অ্যাপ্লিকেশন ত্রুটি ঘটেছে।",
      goHome: "হোমে যান",
      tryAgain: "আবার চেষ্টা করুন",
    },
    sessions: {
      title: "শিক্ষাবর্ষ",
      batch: "ব্যাচ ০৪",
      scheduled: "ব্যাচ ০৪-এর জন্য নির্ধারিত",
      pending: "শিক্ষাবর্ষ মডিউল অপেক্ষমাণ",
      desc: "শিক্ষাবর্ষ ব্যবস্থাপনা ব্যাচ ০৪-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    classes: {
      title: "শ্রেণি",
      batch: "ব্যাচ ০৪",
      scheduled: "ব্যাচ ০৪-এর জন্য নির্ধারিত",
      pending: "শ্রেণি মডিউল অপেক্ষমাণ",
      desc: "শ্রেণি কনফিগারেশন ব্যাচ ০৪-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    sections: {
      title: "শাখা",
      batch: "ব্যাচ ০৪",
      scheduled: "ব্যাচ ০৪-এর জন্য নির্ধারিত",
      pending: "শাখা মডিউল অপেক্ষমাণ",
      desc: "ক্লাস শাখা ব্যবস্থাপনা ব্যাচ ০৪-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    subjects: {
      title: "বিষয়",
      batch: "ব্যাচ ০৪",
      scheduled: "ব্যাচ ০৪-এর জন্য নির্ধারিত",
      pending: "বিষয় মডিউল অপেক্ষমাণ",
      desc: "বিষয় তালিকা ও শিক্ষক নির্ধারণ ব্যাচ ০৪-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    routine: {
      title: "ক্লাস রুটিন",
      batch: "ব্যাচ ০৯",
      scheduled: "ব্যাচ ০৯-এর জন্য নির্ধারিত",
      pending: "ক্লাস রুটিন মডিউল অপেক্ষমাণ",
      desc: "সময়সূচি ও রুটিন ব্যবস্থাপনা ব্যাচ ০৯-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    students: {
      title: "শিক্ষার্থী",
      batch: "ব্যাচ ০৭",
      scheduled: "ব্যাচ ০৭-এর জন্য নির্ধারিত",
      pending: "শিক্ষার্থী মডিউল অপেক্ষমাণ",
      desc: "শিক্ষার্থী ডিরেক্টরি ও প্রোফাইল ব্যাচ ০৭-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    teachers: {
      title: "শিক্ষক",
      batch: "ব্যাচ ০৫",
      scheduled: "ব্যাচ ০৫-এর জন্য নির্ধারিত",
      pending: "শিক্ষক মডিউল অপেক্ষমাণ",
      desc: "শিক্ষক ডিরেক্টরি ও বিষয় বণ্টন ব্যাচ ০৫-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    staff: {
      title: "কর্মচারী",
      batch: "ব্যাচ ০৫",
      scheduled: "ব্যাচ ০৫-এর জন্য নির্ধারিত",
      pending: "কর্মচারী মডিউল অপেক্ষমাণ",
      desc: "কর্মচারী ব্যবস্থাপনা ব্যাচ ০৫-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    admissions: {
      title: "ভর্তি",
      batch: "ব্যাচ ০৬",
      scheduled: "ব্যাচ ০৬-এর জন্য নির্ধারিত",
      pending: "ভর্তি মডিউল অপেক্ষমাণ",
      desc: "ভর্তি আবেদন ও শিক্ষার্থী অন্তর্ভুক্তি ব্যাচ ০৬-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    exams: {
      title: "পরীক্ষা",
      batch: "ব্যাচ ১০",
      scheduled: "ব্যাচ ১০-এর জন্য নির্ধারিত",
      pending: "পরীক্ষা মডিউল অপেক্ষমাণ",
      desc: "পরীক্ষা সেটআপ ও সময়সূচি ব্যাচ ১০-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    marks: {
      title: "নম্বর এন্ট্রি",
      batch: "ব্যাচ ১০",
      scheduled: "ব্যাচ ১০-এর জন্য নির্ধারিত",
      pending: "নম্বর এন্ট্রি মডিউল অপেক্ষমাণ",
      desc: "বিষয়ভিত্তিক নম্বর এন্ট্রি ব্যাচ ১০-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    results: {
      title: "ফলাফল",
      batch: "ব্যাচ ১০",
      scheduled: "ব্যাচ ১০-এর জন্য নির্ধারিত",
      pending: "ফলাফল মডিউল অপেক্ষমাণ",
      desc: "জিপিএ হিসাব ও ফলাফল প্রকাশনা ব্যাচ ১০-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    promotion: {
      title: "উত্তীর্ণকরণ",
      batch: "ব্যাচ ১১",
      scheduled: "ব্যাচ ১১-এর জন্য নির্ধারিত",
      pending: "উত্তীর্ণকরণ মডিউল অপেক্ষমাণ",
      desc: "শিক্ষার্থী উত্তীর্ণকরণ ও স্নাতক ব্যাচ ব্যবস্থাপনা ব্যাচ ১১-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    "fee-structure": {
      title: "ফি কাঠামো",
      batch: "ব্যাচ ১২",
      scheduled: "ব্যাচ ১২-এর জন্য নির্ধারিত",
      pending: "ফি কাঠামো মডিউল অপেক্ষমাণ",
      desc: "শ্রেণিভিত্তিক ফি কাঠামো ব্যাচ ১২-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    "fee-collection": {
      title: "ফি আদায়",
      batch: "ব্যাচ ১২",
      scheduled: "ব্যাচ ১২-এর জন্য নির্ধারিত",
      pending: "ফি আদায় মডিউল অপেক্ষমাণ",
      desc: "বকেয়া তৈরি ও ফি আদায় ব্যাচ ১২-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    payments: {
      title: "পেমেন্ট",
      batch: "ব্যাচ ১২",
      scheduled: "ব্যাচ ১২-এর জন্য নির্ধারিত",
      pending: "পেমেন্ট মডিউল অপেক্ষমাণ",
      desc: "ফি পেমেন্ট রসিদ ও ইতিহাস ব্যাচ ১২-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    accounts: {
      title: "হিসাবরক্ষণ",
      batch: "ব্যাচ ১৩",
      scheduled: "ব্যাচ ১৩-এর জন্য নির্ধারিত",
      pending: "হিসাবরক্ষণ মডিউল অপেক্ষমাণ",
      desc: "আয়-ব্যয় হিসাবের খাতা ব্যাচ ১৩-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    payroll: {
      title: "বেতন-ভাতা",
      batch: "ব্যাচ ১৩",
      scheduled: "ব্যাচ ১৩-এর জন্য নির্ধারিত",
      pending: "বেতন-ভাতা মডিউল অপেক্ষমাণ",
      desc: "বেতন কাঠামো ও বেতন প্রক্রিয়াকরণ ব্যাচ ১৩-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    library: {
      title: "গ্রন্থাগার",
      batch: "ব্যাচ ১৪",
      scheduled: "ব্যাচ ১৪-এর জন্য নির্ধারিত",
      pending: "গ্রন্থাগার মডিউল অপেক্ষমাণ",
      desc: "বইয়ের তালিকা ও ইস্যু ব্যবস্থাপনা ব্যাচ ১৪-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    inventory: {
      title: "ইনভেন্টরি",
      batch: "ব্যাচ ১৪",
      scheduled: "ব্যাচ ১৪-এর জন্য নির্ধারিত",
      pending: "ইনভেন্টরি মডিউল অপেক্ষমাণ",
      desc: "স্টক ও সম্পদ ব্যবস্থাপনা ব্যাচ ১৪-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    transport: {
      title: "পরিবহন",
      batch: "ব্যাচ ১৪",
      scheduled: "ব্যাচ ১৪-এর জন্য নির্ধারিত",
      pending: "পরিবহন মডিউল অপেক্ষমাণ",
      desc: "যানবাহন, রুট এবং শিক্ষার্থী পরিবহন ব্যাচ ১৪-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    notices: {
      title: "নোটিশ",
      batch: "ব্যাচ ১৫",
      scheduled: "ব্যাচ ১৫-এর জন্য নির্ধারিত",
      pending: "নোটিশ মডিউল অপেক্ষমাণ",
      desc: "বিদ্যালয়ের ঘোষণা ও নোটিশ ব্যাচ ১৫-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    events: {
      title: "ইভেন্ট",
      batch: "ব্যাচ ১৫",
      scheduled: "ব্যাচ ১৫-এর জন্য নির্ধারিত",
      pending: "ইভেন্ট মডিউল অপেক্ষমাণ",
      desc: "একাডেমিক ও ক্যাম্পাস ইভেন্ট ক্যালেন্ডার ব্যাচ ১৫-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    homework: {
      title: "বাড়ির কাজ",
      batch: "ব্যাচ ১৫",
      scheduled: "ব্যাচ ১৫-এর জন্য নির্ধারিত",
      pending: "বাড়ির কাজ মডিউল অপেক্ষমাণ",
      desc: "বাড়ির কাজ নির্ধারণ ও জমা নেওয়া ব্যাচ ১৫-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    users: {
      title: "ব্যবহারকারী",
      batch: "ব্যাচ ০৩",
      scheduled: "ব্যাচ ০৩-এর জন্য নির্ধারিত",
      pending: "ব্যবহারকারী মডিউল অপেক্ষমাণ",
      desc: "ব্যবহারকারী অ্যাকাউন্ট ব্যবস্থাপনা ব্যাচ ০৩-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    roles: {
      title: "রোল ও অনুমতি",
      batch: "ব্যাচ ০৩",
      scheduled: "ব্যাচ ০৩-এর জন্য নির্ধারিত",
      pending: "রোল ও অনুমতি মডিউল অপেক্ষমাণ",
      desc: "রোল ও পারমিশন প্রশাসন ব্যাচ ০৩-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    settings: {
      title: "বিদ্যালয়ের সেটিংস",
      batch: "ব্যাচ ০৩",
      scheduled: "ব্যাচ ০৩-এর জন্য নির্ধারিত",
      pending: "বিদ্যালয়ের সেটিংস মডিউল অপেক্ষমাণ",
      desc: "প্রতিষ্ঠানের সেটিংস ব্যাচ ০৩-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    "audit-logs": {
      title: "অডিট লগ",
      batch: "ব্যাচ ০৩",
      scheduled: "ব্যাচ ০৩-এর জন্য নির্ধারিত",
      pending: "অডিট লগ মডিউল অপেক্ষমাণ",
      desc: "সিস্টেম অডিট ট্রেইল ভিউয়ার ব্যাচ ০৩-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
    backup: {
      title: "ব্যাকআপ",
      batch: "ব্যাচ ১৭",
      scheduled: "ব্যাচ ১৭-এর জন্য নির্ধারিত",
      pending: "ব্যাকআপ মডিউল অপেক্ষমাণ",
      desc: "ডাটাবেস ও স্টোরেজ ব্যাকআপ ব্যবস্থাপনা ব্যাচ ১৭-এ বাস্তবায়িত হবে। ব্যাচ ০১ ডাটাবেস স্কিমা, অনুমতি এবং নেভিগেশন শেল প্রদান করে।",
      back: "ড্যাশবোর্ডে ফিরে যান",
    },
  },
  auth: {
    loginTitle: "অ্যাকাউন্টে সাইন ইন করুন",
    loginSubtitle: "পোর্টালে প্রবেশ করতে আপনার প্রাতিষ্ঠানিক তথ্য দিন।",
    portalBadge: "প্রশাসনিক ও একাডেমিক পোর্টাল",
    emailLabel: "ইমেইল ঠিকানা",
    emailPlaceholder: "admin@school.local",
    passwordLabel: "পাসওয়ার্ড",
    passwordPlaceholder: "আপনার পাসওয়ার্ড লিখুন",
    showPassword: "পাসওয়ার্ড দেখুন",
    hidePassword: "পাসওয়ার্ড লুকান",
    signInButton: "সাইন ইন",
    signingIn: "সাইন ইন হচ্ছে...",
    invalidCredentials: "ভুল ইমেইল বা পাসওয়ার্ড, অথবা আপনার অ্যাকাউন্টটি নিষ্ক্রিয়।",
    unexpectedError: "এই মুহূর্তে সাইন ইন করা যাচ্ছে না। অনুগ্রহ করে আবার চেষ্টা করুন।",
    emailRequired: "ইমেইল ঠিকানা প্রয়োজন।",
    emailInvalid: "অনুগ্রহ করে একটি বৈধ ইমেইল ঠিকানা লিখুন।",
    passwordRequired: "পাসওয়ার্ড প্রয়োজন।",
    loginSuccess: "সফলভাবে সাইন ইন সম্পন্ন হয়েছে।",
    backToHome: "হোম পেজে ফিরে যান",
    signedInAs: "সাইন ইনকৃত ব্যবহারকারী",
    roleLabel: "ভূমিকা",
    signingOut: "লগআউট হচ্ছে...",
  },
};

export const dictionaries: Record<Language, Dictionary> = {
  en,
  bn,
};
