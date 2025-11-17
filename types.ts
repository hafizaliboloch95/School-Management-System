
export enum UserRole {
  SUPER_ADMIN = 'Super Admin',
  SCHOOL_ADMIN = 'School Admin',
  TEACHER = 'Teacher',
  STUDENT = 'Student',
  PARENT = 'Parent',
  ACCOUNTANT = 'Accountant',
  LIBRARIAN = 'Librarian',
}

export enum UserStatus {
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  LOCKED = 'locked',
}

export interface UserProfile {
  fullName: string;
  photoUrl: string;
  phone: string;
  address: string;
  dateOfBirth: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastLogin: string | null;
  failedLoginAttempts: number;
  lockoutUntil: string | null;
  profile: UserProfile;
}

export interface SessionInfo {
  token: string;
  refreshToken: string;
  expiresAt: number; // timestamp
  ipAddress: string;
  userAgent: string;
}

export type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  session: SessionInfo | null;
};

export type AuthContextType = AuthState & {
  login: (user: User, session: SessionInfo) => void;
  logout: () => void;
  refreshSession: (session: SessionInfo) => void;
};

export type AuthView = 'login' | 'forgot-password' | 'reset-password';

// --- Student Management System Types ---

export enum BloodGroup {
  APos = 'A+',
  ANeg = 'A-',
  BPos = 'B+',
  BNeg = 'B-',
  OPos = 'O+',
  ONeg = 'O-',
  ABPos = 'AB+',
  ABNeg = 'AB-',
}

export enum StudentStatus {
    ACTIVE = 'active',
    TRANSFERRED = 'transferred',
    ALUMNI = 'alumni',
    SUSPENDED = 'suspended',
    EXPELLED = 'expelled',
    DELETED = 'deleted',
}

export enum DocumentType {
    BIRTH_CERTIFICATE = 'birth_certificate',
    TRANSFER_CERTIFICATE = 'transfer_certificate',
    AADHAR = 'aadhar',
    PHOTO = 'photo',
    MARKSHEET = 'marksheet',
}

export interface Student {
    studentId: string;
    admissionNumber: string;
    userId: string;
    user: User;
    classId: string;
    className: string; // denormalized for display
    sectionId: string;
    sectionName: string; // denormalized for display
    rollNumber: number;
    admissionDate: string;
    dateOfBirth: string;
    bloodGroup: BloodGroup;
    nationality: string;
    religion: string;
    status: StudentStatus;
    parents: Parent[];
    documents: StudentDocument[];
    disciplinaryRecords: DisciplinaryRecord[];
}

export interface Parent {
    parentId: string;
    userId: string;
    user: User;
    relationship: 'father' | 'mother' | 'guardian';
    isPrimaryContact: boolean;
}

export interface StudentDocument {
    documentId: string;
    documentType: DocumentType;
    fileName: string;
    filePath: string;
    uploadedAt: string;
}

export interface DisciplinaryRecord {
    recordId: string;
    incidentDate: string;
    incidentType: string;
    severity: 'minor' | 'moderate' | 'major' | 'severe';
    description: string;
    actionTaken: string;
    reportedBy: string; // User's full name
}

export interface StudentListResponse {
    students: Student[];
    total: number;
    page: number;
    totalPages: number;
}

// --- Academic Management System Types ---

export interface AcademicYear {
    id: string;
    yearName: string; // e.g., "2024-2025"
    startDate: string;
    endDate: string;
    isCurrent: boolean;
}

export interface ClassInfo {
    id: string;
    className: string; // e.g., "Grade 10"
    numericValue: number;
    capacity: number;
    classTeacherId: string;
    classTeacherName: string; // Denormalized
    sections: Section[];
    subjects: ClassSubject[];
}

export interface Section {
    id: string;
    classId: string;
    sectionName: string; // e.g., "A"
    capacity: number;
    roomNumber: string;
    students?: Student[]; // Often populated on demand
}

export interface Subject {
    id: string;
    subjectName: string;
    subjectCode: string;
    subjectType: 'core' | 'elective' | 'co-curricular';
    color: string; // For UI color coding
}

export interface ClassSubject {
    subjectId: string;
    periodsPerWeek: number;
}

export interface TeacherAssignment {
    teacherId: string;
    subjectId: string;
}

export interface TimetablePeriod {
    id: string;
    periodName: string;
    startTime: string; // "HH:MM"
    endTime: string; // "HH:MM"
    isBreak: boolean;
}

export interface TimetableEntry {
    id:string;
    dayOfWeek: number; // 1=Monday...
    periodId: string;
    subjectId: string;
    teacherId: string;
    // For UI display, denormalized
    subjectName?: string;
    teacherName?: string;
    subjectColor?: string;
    // For conflict detection
    hasConflict?: boolean;
}

// --- Attendance Management System Types ---

export enum AttendanceStatus {
    PRESENT = 'present',
    ABSENT = 'absent',
    LATE = 'late',
    HALF_DAY = 'half_day',
    ON_LEAVE = 'on_leave',
}

export enum LeaveStatus {
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
}

export enum LeaveType {
    SICK = 'sick',
    CASUAL = 'casual',
    EMERGENCY = 'emergency',
    VACATION = 'vacation',
}

export interface AttendanceRecord {
    studentId: string;
    status: AttendanceStatus;
    remarks?: string;
}

export interface LeaveApplication {
    id: string;
    studentId: string;
    studentName: string;
    studentPhoto: string;
    className: string;
    leaveType: LeaveType;
    fromDate: string;
    toDate: string;
    reason: string;
    status: LeaveStatus;
    appliedAt: string;
}

export interface AttendanceAnalyticsData {
    todayPercentage: number;
    monthlyAverage: number;
    defaultersCount: number;
    pendingLeaves: number;
    defaulterList: {
        studentId: string;
        name: string;
        className: string;
        photoUrl: string;
        percentage: number;
        absentDays: number;
    }[];
}

// --- Fee Management System Types ---

export interface FeeType {
    id: string;
    name: string;
    code: string;
    description?: string;
    isRefundable: boolean;
    isTaxApplicable: boolean;
    taxPercentage?: number;
    isActive: boolean;
}

export interface FeeStructure {
    id: string;
    academicYearId: string;
    classId: string;
    feeTypeId: string;
    amount: number;
    frequency: 'one_time' | 'monthly' | 'quarterly' | 'half_yearly' | 'annual';
    dueDateType?: 'fixed_date' | 'months_from_admission' | 'flexible';
}

export interface FeeInstallment {
    id:string;
    feeStructureId: string;
    name: string;
    installmentNumber: number;
    amount: number;
    dueDate: string;
    lateFeeApplicable: boolean;
    lateFeeAmount: number;
    lateFeeType: 'fixed' | 'percentage';
    lateFeeGraceDays: number;
}

export interface FeeDiscount {
    id: string;
    name: string;
    code: string;
    type: 'percentage' | 'fixed_amount';
    value: number;
    isActive: boolean;
}

export interface FeePaymentItem {
    feeInstallmentId: string;
    amountPaid: number;
}

export interface FeePayment {
    id: string;
    receiptNumber: string;
    studentId: string;
    academicYearId: string;
    paymentDate: string;
    totalAmount: number;
    discountAmount: number;
    lateFeeAmount: number;
    netAmount: number;
    paymentMethod: 'cash' | 'cheque' | 'card' | 'upi' | 'net_banking' | 'online_gateway';
    transactionId?: string;
    paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
    collectedBy: string; // User's full name
    remarks?: string;
    items: FeePaymentItem[];
}

export interface StudentFeeInstallment extends FeeInstallment {
    status: 'paid' | 'unpaid' | 'overdue';
    paidAmount: number;
    dueAmount: number;
    lateFee: number;
    paymentId?: string;
}

export interface StudentFeeSummary {
    totalFee: number;
    totalPaid: number;
    totalDiscount: number;
    totalDue: number;
    installments: StudentFeeInstallment[];
}

export interface FeeAnalyticsData {
    todayCollection: number;
    totalOutstanding: number;
    collectionPercentage: number;
    defaultersCount: number;
    defaulterList: {
        studentId: string;
        name: string;
        className: string;
        photoUrl: string;
        dueAmount: number;
        daysOverdue: number;
    }[];
}


// --- Human Resource Management System Types ---

export interface Department {
    id: string;
    name: string;
    code: string;
}

export interface Designation {
    id: string;
    name: string;
    departmentId: string;
    isTeachingStaff: boolean;
}

export enum EmploymentStatus {
    ACTIVE = 'active',
    ON_LEAVE = 'on_leave',
    RESIGNED = 'resigned',
    TERMINATED = 'terminated',
}

export interface Staff {
    id: string;
    userId: string;
    user: User;
    employeeCode: string;
    departmentId: string;
    departmentName: string; // denormalized
    designationId: string;
    designationName: string; // denormalized
    joiningDate: string;
    status: EmploymentStatus;
}

export interface SalaryStructure {
    id: string;
    designationId: string;
    basicSalary: number;
    allowances: Record<string, number>; // e.g., { hra: 15000, medical: 1250 }
    deductions: Record<string, { percentage?: number, fixed?: number }>; // e.g., { pf: { percentage: 12 }, tds: { fixed: 2000 }}
}

export interface PayrollCycle {
    id: string;
    name: string; // e.g., "November 2024"
    month: number;
    year: number;
    status: 'draft' | 'calculated' | 'paid';
}

export interface PayrollEntry {
    id: string;
    payrollCycleId: string;
    staffId: string;
    staff: Staff; // Denormalized for UI
    workingDays: number;
    presentDays: number;
    basicSalary: number; // This is the calculated "earned basic"
    allowancesBreakdown: Record<string, number>;
    totalAllowances: number;
    grossSalary: number;
    deductionsBreakdown: Record<string, number>;
    totalDeductions: number;
    netSalary: number;
}

export interface StaffLeaveType {
    id: string;
    name: string;
    totalDaysPerYear: number;
}

export interface StaffLeave {
    id: string;
    staffId: string;
    staff: Staff; // Denormalized
    leaveTypeId: string;
    leaveTypeName: string; // Denormalized
    fromDate: string;
    toDate: string;
    reason: string;
    status: LeaveStatus;
}

// --- Library Management System Types ---

export enum BookCopyStatus {
    AVAILABLE = 'available',
    ISSUED = 'issued',
    RESERVED = 'reserved',
    MAINTENANCE = 'maintenance',
    LOST = 'lost',
    DAMAGED = 'damaged',
}

export enum IssueStatus {
    ISSUED = 'issued',
    RETURNED = 'returned',
    OVERDUE = 'overdue',
    LOST = 'lost',
}

export enum MembershipStatus {
    ACTIVE = 'active',
    SUSPENDED = 'suspended',
    EXPIRED = 'expired',
}

export interface BookCategory {
    id: string;
    name: string;
}

export interface Book {
    id: string;
    isbn: string;
    title: string;
    authors: string[];
    publisher: string;
    publicationYear: number;
    categoryId: string;
    categoryName: string; // denormalized
    description: string;
    coverImageUrl: string;
    totalCopies: number;
    availableCopies: number;
}

export interface BookCopy {
    id: string;
    bookId: string;
    barcode: string;
    status: BookCopyStatus;
    condition: 'new' | 'good' | 'fair' | 'poor';
}

export interface LibraryMember {
    id: string;
    userId: string;
    user: User | Student; // Can be a staff or student
    memberType: 'student' | 'teacher' | 'staff';
    libraryCardNumber: string;
    maxBooksAllowed: number;
    status: MembershipStatus;
    currentIssues: BookIssue[];
}

export interface BookIssue {
    id: string;
    bookCopyId: string;
    bookCopy?: BookCopy; // Denormalized
    book?: Book; // Denormalized
    memberId: string;
    issueDate: string;
    dueDate: string;
    returnDate: string | null;
    status: IssueStatus;
    fineAmount: number;
}

export interface LibraryAnalyticsData {
    totalBooks: number;
    booksOnLoan: number;
    overdueBooks: number;
    totalMembers: number;
    popularBooks: { book: Book, issueCount: number }[];
    recentActivity: (BookIssue & { memberName: string, bookTitle: string })[];
}

export interface BookListResponse {
    books: Book[];
    total: number;
    page: number;
    totalPages: number;
}


// --- Dashboard & Communication Types ---

export type WidgetType = 'kpi_card' | 'chart' | 'table' | 'calendar' | 'activity_feed' | 'alert' | 'quick_action';

export interface KpiData {
    value: string;
    change?: string;
    trend?: 'up' | 'down' | 'neutral';
    icon: 'users' | 'dollar-sign' | 'check-circle' | 'briefcase';
    color: 'blue' | 'green' | 'red' | 'purple';
}

export interface ChartData {
    type: 'donut' | 'bar';
    labels: string[];
    datasets: {
        label: string;
        data: number[];
        colors: string[];
    }[];
}

export interface TableDataRow {
    [key: string]: string | number | React.ReactNode;
}
export interface TableData {
    headers: string[];
    rows: TableDataRow[];
}

export interface QuickActionData {
    label: string;
    icon: 'file-plus' | 'megaphone' | 'receipt' | 'user';
    action: string; // a key to identify the action
}

export interface AlertData {
    id: string;
    severity: 'info' | 'warning' | 'critical';
    title: string;
    message: string;
}

export interface DashboardWidget {
    id: string;
    name: string;
    type: WidgetType;
    position: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
    data: KpiData | ChartData | TableData | QuickActionData[] | AlertData[];
}

export interface DashboardLayoutResponse {
    widgets: DashboardWidget[];
}

export interface Notice {
    id: string;
    title: string;
    content: string;
    priority: 'urgent' | 'high' | 'normal';
    category: 'academic' | 'administrative' | 'events' | 'general';
    postedBy: string;
    postedAt: string;
    attachments: { name: string, url: string }[];
}
