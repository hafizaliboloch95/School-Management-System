
import React from 'react';

export enum UserRole {
  SUPER_ADMIN = 'Super Admin',
  SCHOOL_ADMIN = 'School Admin',
  TEACHER = 'Teacher',
  STUDENT = 'Student',
  PARENT = 'Parent',
  ACCOUNTANT = 'Accountant',
  LIBRARIAN = 'Librarian',
  TRANSPORT_MANAGER = 'Transport Manager',
  DRIVER = 'Driver',
  HOSTEL_WARDEN = 'Hostel Warden',
}

export enum UserStatus {
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  LOCKED = 'locked',
}

export type MainView = 'dashboard' | 'students' | 'academics' | 'attendance' | 'finance' | 'hr' | 'library' | 'communication' | 'exams' | 'analytics' | 'security' | 'integrations' | 'gamification' | 'testing' | 'transport' | 'hostel';

export interface UserProfile {
  fullName: string;
  photoUrl: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  children?: { id: string, name: string, class: string }[];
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
  isMfaEnabled?: boolean;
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
    icon: 'users' | 'dollar-sign' | 'check-circle' | 'briefcase' | 'trending-up' | 'alert-triangle' | 'bus' | 'map' | 'fuel' | 'tool' | 'alert-circle' | 'navigation' | 'map-pin' | 'building' | 'bed' | 'utensils' | 'coffee';
    color: 'blue' | 'green' | 'red' | 'purple' | 'yellow';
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
    poll?: {
        question: string;
        options: { id: string, text: string, votes: number }[];
        totalVotes: number;
    };
}

export enum MessageType {
    TEXT = 'text',
    IMAGE = 'image',
    FILE = 'file',
    VOICE = 'voice',
}

export interface SuggestedAction {
    label: string;
    type: 'navigate' | 'query';
    value: string;
}

export interface ChatMessage {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    suggestedActions?: SuggestedAction[];
}

export interface Message {
    id: string;
    senderId: string;
    senderName: string;
    senderPhoto: string;
    timestamp: string;
    type: MessageType;
    content: string;
    fileName?: string;
    fileSize?: string;
    isRead: boolean;
}

export interface Conversation {
    id: string;
    type: 'one-on-one' | 'group';
    name: string;
    avatarUrl: string;
    participants: { id: string, name: string }[];
    lastMessage: {
        text: string;
        timestamp: string;
    };
    unreadCount: number;
    isTyping?: boolean;
}

export enum EventType {
    HOLIDAY = 'holiday',
    EXAM = 'exam',
    EVENT = 'event',
    VIRTUAL_CLASS = 'virtual_class',
}

export interface CalendarEvent {
    id: string;
    title: string;
    date: string; // YYYY-MM-DD
    type: EventType;
    description?: string;
    startTime?: string;
    endTime?: string;
    location?: string;
    link?: string;
}


// --- Examination System Types ---

export enum ExamStatus {
    UPCOMING = 'upcoming',
    LIVE = 'live',
    COMPLETED = 'completed',
    PUBLISHED = 'published',
    CANCELLED = 'cancelled',
}

export enum QuestionType {
    MCQ = 'multiple_choice',
    SUBJECTIVE = 'subjective',
    TRUE_FALSE = 'true_false',
}

export interface Exam {
    id: string;
    name: string;
    classId: string;
    className: string; // denormalized
    subjectId: string;
    subjectName: string; // denormalized
    date: string;
    startTime: string;
    durationMinutes: number;
    totalMarks: number;
    status: ExamStatus;
}

export interface Question {
    id: string;
    examId: string;
    type: QuestionType;
    text: string;
    options?: { id: string; text: string }[];
    correctAnswer?: string | string[]; // Can be one ID for MCQ, or multiple for multi-select
    marks: number;
}

export enum QuestionState {
    NOT_ANSWERED = 'not_answered',
    ANSWERED = 'answered',
    MARKED_FOR_REVIEW = 'marked_for_review',
}

export interface ExamSession {
    studentId: string;
    examId: string;
    startTime: number; // timestamp
    endTime: number; // timestamp
    answers: Record<string, { answer: any; status: QuestionState }>; // Key: questionId
}

export interface SubjectPerformance {
    subjectName: string;
    marksObtained: number;
    totalMarks: number;
    grade: string;
    remarks: string;
}

export interface ReportCardData {
    student: Student;
    exam: Exam;
    performance: SubjectPerformance[];
    totalMarksObtained: number;
    percentage: number;
    classRank: number;
    overallGrade: string;
    attendance: {
        totalDays: number;
        presentDays: number;
    };
    teacherRemarks: string;
    principalSignatureUrl?: string;
}

// --- Analytics Engine Types ---

export interface PerformanceHistory {
    label: string; // e.g., "Term 1", "Mid-Term"
    score: number;
}

export interface StudentPerformancePrediction {
    student: Student;
    currentAverage: number;
    predictedScore: number;
    riskLevel: 'low' | 'medium' | 'high';
    predictionFactors: string[];
    recommendations: string[];
    history: PerformanceHistory[];
}

// --- AI & Virtual Assistant Types ---

export interface ProactiveSuggestion {
    id: string;
    type: 'warning' | 'reminder' | 'tip' | 'insight';
    title: string;
    message: string;
    action?: SuggestedAction;
    priority: 'high' | 'medium' | 'low';
}

// --- Security & Compliance Types ---

export interface ActiveSession {
  id: string;
  userId: string;
  user: {
    name: string;
    role: UserRole;
  };
  ipAddress: string;
  device: string;
  location: string;
  loginTime: string;
  isCurrent?: boolean;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: {
    name: string;
    role: UserRole;
  };
  action: string;
  details: string;
}

// --- Integrations Types ---

export enum IntegrationCategory {
    PAYMENT = 'Payment Gateways',
    COMMUNICATION = 'Communication',
    CLOUD_STORAGE = 'Cloud Storage',
    LMS = 'LMS',
}

export enum IntegrationStatus {
    CONNECTED = 'connected',
    NOT_CONFIGURED = 'not_configured',
    ERROR = 'error',
}

export interface IntegrationSetting {
    key: string;
    label: string;
    type: 'text' | 'password' | 'boolean';
    value: string | boolean;
    required: boolean;
}

export interface Integration {
    id: string;
    name: string;
    description: string;
    logo: 'stripe' | 'twilio' | 'aws' | 'google-classroom';
    category: IntegrationCategory;
    status: IntegrationStatus;
    settings: IntegrationSetting[];
    isEnabled: boolean;
}

// --- Gamification Types ---

export interface GamificationProfile {
    userId: string;
    level: number;
    xp: number;
    xpForNextLevel: number;
    points: number;
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: 'shield-check' | 'award' | 'star' | 'trophy';
    isEarned: boolean;
}

export interface LeaderboardEntry {
    rank: number;
    studentId: string;
    studentName: string;
    studentPhoto: string;
    points: number;
    isCurrentUser: boolean;
}

export interface Challenge {
    id: string;
    title: string;
    description: string;
    points: number;
    isCompleted: boolean;
}

export interface GamificationData {
    profile: GamificationProfile;
    badges: Badge[];
    leaderboard: LeaderboardEntry[];
    challenges: Challenge[];
}

// --- Testing & QA Types ---

export interface TestCase {
    description: string;
    status: 'passed' | 'failed' | 'skipped';
    duration: number; // in ms
    error?: string;
}

export interface TestSuite {
    fileName: string;
    status: 'passed' | 'failed';
    duration: number;
    tests: TestCase[];
}

export interface TestRunReport {
    suites: TestSuite[];
    summary: {
        totalSuites: number;
        passedSuites: number;
        totalTests: number;
        passedTests: number;
        duration: number;
    };
    coverage: {
        statements: number;
        branches: number;
        functions: number;
        lines: number;
    };
}

// --- Transport Management System Types ---

export enum VehicleType {
    BUS = 'bus',
    VAN = 'van',
    CAR = 'car',
}

export enum VehicleStatus {
    ACTIVE = 'active',
    MAINTENANCE = 'maintenance',
    OUT_OF_SERVICE = 'out_of_service',
    RETIRED = 'retired',
}

export interface Vehicle {
    id: string;
    vehicleNumber: string;
    type: VehicleType;
    model: string;
    manufacturer: string;
    seatingCapacity: number;
    currentCapacityUsed: number;
    fuelType: 'diesel' | 'petrol' | 'cng' | 'electric';
    status: VehicleStatus;
    gpsDeviceId: string;
    photoUrl: string;
    lastServiceDate: string;
    nextServiceDate: string;
    insuranceExpiryDate: string;
    currentLocation?: { lat: number; lng: number }; // Real-time data
    currentSpeed?: number; // Real-time data
}

export interface RouteStop {
    id: string;
    stopName: string;
    address: string;
    lat: number;
    lng: number;
    order: number;
    arrivalTime: string; // "HH:MM"
    pickupCount: number;
    dropoffCount: number;
}

export interface TransportRoute {
    id: string;
    routeNumber: string;
    routeName: string;
    startLocation: string;
    endLocation: string;
    totalDistanceKm: number;
    estimatedTimeMinutes: number;
    stops: RouteStop[];
    isActive: boolean;
    assignedVehicleId?: string;
    vehicleNumber?: string; // Denormalized
}

export interface Driver {
    id: string;
    userId: string;
    user: User;
    licenseNumber: string;
    licenseExpiryDate: string;
    experienceYears: number;
    rating: number;
    status: 'active' | 'on_leave' | 'suspended';
    assignedRouteId?: string;
    routeName?: string;
}

export interface TransportAnalyticsData {
    totalVehicles: number;
    activeRoutes: number;
    studentsUsingTransport: number;
    monthlyFuelCost: number;
    avgMaintenanceCost: number;
    onTimePerformance: number;
    vehiclesInMaintenance: number;
}

// --- Hostel Management System Types ---

export enum HostelType {
    BOYS = 'boys',
    GIRLS = 'girls',
    STAFF = 'staff',
    MIXED = 'mixed',
}

export interface Hostel {
    id: string;
    name: string;
    code: string;
    type: HostelType;
    totalCapacity: number;
    currentOccupancy: number;
    wardenName: string;
    contactPhone: string;
}

export interface HostelRoom {
    id: string;
    hostelId: string;
    roomNumber: string;
    floorNumber: number;
    type: 'single' | 'double' | 'triple' | 'dormitory';
    capacity: number;
    currentOccupancy: number;
    rent: number;
    status: 'available' | 'full' | 'maintenance';
    occupants?: { studentId: string; name: string }[]; // Denormalized
}

export interface HostelAllocation {
    id: string;
    studentId: string;
    studentName: string; // Denormalized
    hostelId: string;
    roomId: string;
    roomNumber: string; // Denormalized
    bedId: string;
    allocationDate: string;
    status: 'active' | 'checked_out';
}

export interface MessMenuDay {
    day: string; // Monday, Tuesday...
    breakfast: string[];
    lunch: string[];
    snacks: string[];
    dinner: string[];
}

export interface VisitorLogEntry {
    id: string;
    visitorName: string;
    studentId: string;
    studentName: string; // Denormalized
    relation: string;
    checkInTime: string; // ISO string
    checkOutTime?: string; // ISO string
    purpose: string;
}

export interface MaintenanceRequest {
    id: string;
    hostelId: string;
    roomNumber: string;
    issueType: string;
    description: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
    status: 'pending' | 'in_progress' | 'completed';
    reportedDate: string;
}

export interface HostelAnalyticsData {
    totalCapacity: number;
    currentOccupancy: number;
    occupancyRate: number;
    studentsPresentToday: number;
    pendingMaintenance: number;
    activeVisitors: number;
}
