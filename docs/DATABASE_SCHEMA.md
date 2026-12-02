# Database Schema Reference

> **Critical Invariant:** **Enrollment records MUST NEVER be overwritten.** When a student is promoted, graduated, or transferred between sessions/classes, create a new `Enrollment` row for the target session and update the historical row's `status` / `isActive` flags as appropriate without mutating historical session records.

## Core & System Models

- **User**: System user accounts with optional email/phone login identifiers, hashed passwords, role assignment, and soft-delete tracking.
  - Unique: `email`, `phone`
  - Indexes: `roleId`, `email`, `phone`
- **Role**: Named RBAC roles (system and custom) with English/Bangla labels.
  - Unique: `name`
- **Permission**: Granular `module:action` capability definitions.
  - Unique: `code`
- **RolePermission**: Join table linking roles and permissions.
  - Composite PK: `(roleId, permissionId)`
- **Session**: Persistent user authentication sessions with token, expiry, IP, and user agent.
  - Unique: `token`
  - Indexes: `userId`
- **PasswordReset**: Single-use password reset tokens with expiration and consumption timestamp.
  - Unique: `token`
- **AuditLog**: Immutable trail of user actions, old/new JSON snapshots, and entity references.
  - Indexes: `userId`, `module`, `(entityType, entityId)`, `createdAt`
- **SchoolSettings**: Singleton configuration (`id = "singleton"`) storing school profile, ID formats, SMTP, SMS, S3, and backup preferences.

## Academic Structure

- **AcademicSession**: Academic years/sessions with active and current flags.
  - Unique: `name`
  - Indexes: `isActive`, `isCurrent`
- **Class**: Academic grade levels scoped to an `AcademicSession`.
  - Unique: `(sessionId, name)`
  - Indexes: `sessionId`
- **Section**: Subdivisions of a class with room number, capacity, and optional class teacher.
  - Unique: `(classId, name)`
  - Indexes: `classId`
- **Subject**: Master subject catalog with full/pass marks and CQ/MCQ/Practical breakdowns.
  - Unique: `code`
  - Indexes: `code`
- **ClassSubject**: Mapping of subjects assigned to a class.
  - Unique: `(classId, subjectId)`
  - Indexes: `classId`, `subjectId`
- **ClassSubjectTeacher**: Assignment of a teacher to a `ClassSubject` within a session.
  - Unique: `(classSubjectId, teacherId, sessionId)`
- **TeacherSubject**: Session-scoped qualification/assignment linking teachers and subjects.
  - Unique: `(teacherId, subjectId, sessionId)`

## People & Enrollment

- **Teacher**: Faculty profiles linked 1:1 to `User` with employee ID, qualifications, and department.
  - Unique: `employeeId`, `userId`
  - Indexes: `employeeId`, `userId`
- **Staff**: Non-teaching staff profiles linked 1:1 to `User` with designation and department.
  - Unique: `employeeId`, `userId`
  - Indexes: `employeeId`, `userId`
- **Student**: Student master records including guardian info, birth registration, and enrollment status.
  - Unique: `studentId`, `userId`
  - Indexes: `studentId`, `userId`, `status`, `name`, `fatherPhone`, `guardianPhone`
- **Parent**: Parent/guardian user profiles linked 1:1 to `User`.
  - Unique: `userId`
  - Indexes: `userId`, `phone`
- **ParentStudent**: Many-to-many relationship between parents and students with relation and primary contact flag.
  - Composite PK: `(parentId, studentId)`
- **Enrollment**: Session-specific placement of a student in a class, section, and roll number. **Enrollment records MUST NEVER be overwritten.**
  - Unique: `(studentId, sessionId)`, `(sessionId, classId, sectionId, roll)`
  - Indexes: `studentId`, `sessionId`, `classId`, `sectionId`

## Admission

- **AdmissionApplication**: Prospective student applications, document URLs, payment state, review notes, and linked admitted student.
  - Unique: `applicationNo`, `studentId`
  - Indexes: `applicationNo`, `status`, `sessionId`, `phone`

## Attendance & Routine

- **Attendance**: Daily student attendance records scoped to session, class, section, and date.
  - Unique: `(studentId, date)`
  - Indexes: `studentId`, `date`, `(classId, sectionId, date)`, `sessionId`
- **TeacherAttendance**: Daily teacher attendance records.
  - Unique: `(teacherId, date)`
  - Indexes: `date`
- **StaffAttendance**: Daily staff attendance records.
  - Unique: `(staffId, date)`
  - Indexes: `date`
- **Routine**: Weekly class timetable slots by session, class, section, day, and period.
  - Unique: `(sessionId, classId, sectionId, dayOfWeek, period)`
  - Indexes: `(teacherId, dayOfWeek)`, `(roomNumber, dayOfWeek)`

## Examination, Results & Promotion

- **Exam**: Exam definitions scoped to session, class, and optional section with publication workflow.
  - Indexes: `(sessionId, classId)`, `status`, `isPublished`
- **ExamSubject**: Per-subject mark limits and schedule inside an exam.
  - Unique: `(examId, subjectId)`
- **ExamRoutine**: Scheduled exam dates, times, and rooms per exam and subject.
  - Indexes: `(examId, examDate)`
- **Mark**: Raw CQ/MCQ/Practical marks, computed grade/GP, absence flag, and enterer audit.
  - Unique: `(examId, examSubjectId, studentId)`
  - Indexes: `examId`, `studentId`, `subjectId`
- **ExamResult**: Aggregated student exam result with GPA, letter grade, and class/section positions.
  - Unique: `(examId, studentId)`
  - Indexes: `examId`, `studentId`, `isPublished`
- **SubjectResult**: Subject-level result breakdown attached to an `ExamResult`.
  - Unique: `(examResultId, subjectId)`
- **GradingScale**: Named grading scale definitions with default selector.
- **GradeRange**: Numeric mark intervals mapped to letter grades and grade points.
  - Indexes: `(gradingScaleId, order)`
- **PromotionBatch**: Batch workflow for promoting, graduating, or transferring students between sessions/classes.
  - Indexes: `fromSessionId`, `toSessionId`, `status`
- **PromotionStudent**: Per-student outcome inside a `PromotionBatch`, tracking old and new enrollment IDs and rolls.
  - Unique: `(batchId, studentId)`
  - Indexes: `batchId`, `studentId`

## Fees, Accounting & Payroll

- **FeeType**: Master fee categories (e.g., Tuition, Exam Fee, Transport).
  - Unique: `code`
- **FeeStructure**: Session- and class-level fee templates.
  - Unique: `(sessionId, classId)`
- **FeeStructureItem**: Individual fee amounts and frequencies within a `FeeStructure`.
  - Unique: `(feeStructureId, feeTypeId)`
- **FeeDue**: Generated student fee obligations with paid/due amounts and due dates.
  - Indexes: `(studentId, status)`, `(sessionId, month, year)`
- **FeePayment**: Student fee collection receipts with discounts, fines, and payment methods.
  - Unique: `receiptNo`
  - Indexes: `studentId`, `receiptNo`, `paymentDate`
- **FeePaymentAllocation**: Allocation of a `FeePayment` across one or more `FeeDue` records.
  - Unique: `(paymentId, dueId)`
- **Discount**: Student fee waivers/discounts by percentage or fixed amount.
  - Indexes: `studentId`
- **AccountCategory**: Hierarchical chart of accounts (`INCOME`, `EXPENSE`, `ASSET`, `LIABILITY`).
- **AccountTransaction**: Ledger entries for school income and expenses.
  - Indexes: `categoryId`, `transactionDate`, `type`
- **SalaryStructure**: Effective salary breakdown (basic, allowances, deductions) per employee.
  - Indexes: `(employeeId, employeeType)`
- **SalaryPayment**: Monthly payroll records for teachers and staff.
  - Unique: `(employeeId, employeeType, month, year)`
  - Indexes: `(month, year)`, `status`

## Library, Inventory & Transport

- **BookCategory**: Library book classifications.
- **Book**: Library catalog tracking ISBN, total copies, and available copies.
  - Unique: `isbn`
  - Indexes: `title`, `author`, `categoryId`
- **BookIssue**: Book borrowing, due dates, returns, and late fines.
  - Indexes: `bookId`, `studentId`, `status`
- **InventoryCategory**: Asset and supply categories.
- **InventoryItem**: Stock items with current/minimum quantities and unit prices.
  - Unique: `code`
  - Indexes: `name`, `code`
- **InventoryTransaction**: Stock in/out/damage/adjustment ledger.
  - Indexes: `itemId`, `transactionDate`
- **Vehicle**: School buses/vans with capacity and driver/helper contact details.
  - Unique: `registrationNo`
- **TransportRoute**: Named bus routes linked to a vehicle.
- **TransportStop**: Ordered pickup/drop stops along a route.
  - Indexes: `routeId`
- **TransportAssignment**: Student assignment to a route, stops, and monthly transport fee.
  - Unique: `studentId`
- **VehicleMaintenance**: Service and repair log per vehicle.
  - Indexes: `vehicleId`

## Communication, Homework, Leave, Documents & CMS

- **Notice**: Announcements targeted by audience, class, or section.
  - Indexes: `isPublished`, `type`, `audience`
- **Event**: School calendar events.
  - Indexes: `startDate`, `type`
- **Notification**: In-app user notifications with read tracking.
  - Indexes: `(userId, isRead)`, `createdAt`
- **NotificationLog**: Delivery log for SMS/Email notifications.
  - Indexes: `status`, `channel`
- **Homework**: Teacher-assigned homework per class, section, and subject.
  - Indexes: `(classId, sectionId)`, `teacherId`, `dueDate`
- **HomeworkSubmission**: Student homework submissions, late flags, marks, and teacher feedback.
  - Unique: `(homeworkId, studentId)`
  - Indexes: `studentId`
- **LeaveApplication**: Teacher/staff leave requests and approval status.
  - Indexes: `teacherId`, `status`
- **StudentDocument**: Uploaded document references for a student.
  - Indexes: `studentId`
- **Certificate**: Issued certificates (testimonial, transfer, ID card, marksheet, etc.) with QR verification code.
  - Unique: `certificateNo`
  - Indexes: `studentId`, `certificateNo`
- **WebPage**: Public website CMS pages with bilingual content and SEO metadata.
  - Unique: `slug`
- **GalleryImage**: Published school photo gallery entries.
