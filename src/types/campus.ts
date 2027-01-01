export type AuthStage = 'splash' | 'welcome' | 'login' | 'otp' | 'authenticated';

export type AppRoute =
  | 'home'
  | 'academics'
  | 'games'
  | 'profile'
  | 'fees'
  | 'notices'
  | 'results'
  | 'growth'
  | 'attendance'
  | 'homework'
  | 'topics'
  | 'timetable'
  | 'subjects'
  | 'library';

export type NavTab = 'home' | 'academics' | 'games' | 'profile';

export interface ClassPeriod {
  id: string;
  subject: string;
  teacher: string;
  time: string;
  endTime: string;
  room: string;
  icon: 'calculate' | 'science' | 'book' | 'languages' | 'globe' | 'palette' | 'music' | 'trophy';
  active?: boolean;
}

export interface DayRoutine {
  day: string;
  short: string;
  periods: ClassPeriod[];
}

export interface HomeworkItem {
  id: string;
  subject: string;
  title: string;
  description: string;
  teacher: string;
  assignedDate: string;
  dueDate: string;
  status: 'pending' | 'submitted';
  attachmentName?: string;
}

export interface CoveredTopic {
  id: string;
  subject: string;
  chapter: string;
  topic: string;
  teacher: string;
  time: string;
  summary: string;
}

export interface SubjectInfo {
  id: string;
  name: string;
  teacher: string;
  code: string;
  weeklyClasses: number;
  progress: number;
  nextTopic: string;
  icon: ClassPeriod['icon'];
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  subject: string;
  pages: number;
  level: string;
  description: string;
}

export interface ExamSubjectMark {
  name: string;
  marks: number | null;
  max: number;
}

export type ExamTermKey = 'first' | 'mid' | 'final';

export interface ExamResult {
  key: ExamTermKey;
  label: string;
  title: string;
  status: 'Published' | 'Pending';
  totalMarks: string;
  percentage: string;
  grade: string;
  remarks: string;
  subjects: ExamSubjectMark[];
}

export interface YearlyGrowthPoint {
  year: string;
  cls: string;
  avg: number;
  total: number;
  max: number;
  delta: string;
}

export interface SubjectGrowthPoint {
  name: string;
  short: string;
  prev: number;
  curr: number;
}

export interface FeeTransaction {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  date: string;
  month: string;
  category: 'Monthly Fee' | 'Inventory' | 'Service' | 'Admission' | 'Arrears';
  status: 'due' | 'paid';
  receiptNo?: string;
  paymentMethod?: string;
  breakdown?: { label: string; amount: number }[];
}

export type NoticeCategory = 'homework' | 'topic' | 'bills' | 'circular';

export interface NoticeItem {
  id: string;
  dateGroup: string;
  dateGroupTag: string;
  category: NoticeCategory;
  badgeLabel: string;
  badgeTone: 'warning' | 'primary' | 'error' | 'neutral';
  metaRight: string;
  title: string;
  summary: string;
  fullText?: string;
  unread: boolean;
  targetRoute?: AppRoute;
  amountText?: string;
}

export interface BusStop {
  id: string;
  name: string;
  eta: string;
  status: 'passed' | 'next' | 'upcoming';
  distance: string;
}

export interface TransportInfo {
  mode: string;
  busRoute: string;
  driverName: string;
  driverPhone: string;
  vehicleNumber: string;
  pickupTime: string;
  dropTime: string;
  schoolHours: string;
  etaMinutes: number;
  distanceLabel: string;
  locationLabel: string;
  stops: BusStop[];
}

export interface AttendanceRecord {
  date: string;
  dayNum: number;
  status: 'present' | 'absent' | 'holiday' | 'weekend' | 'upcoming';
  checkIn?: string;
  note?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  firstName: string;
  className: string;
  shortClass: string;
  section: string;
  rollNo: string;
  admissionNo: string;
  schoolId: string;
  dob: string;
  bloodGroup: string;
  avatarUrl: string;
  parentName: string;
  parentPhone: string;
  emergencyPhone: string;
  schoolName: string;
  schoolLocation: string;
  session: string;
  position: number;
  points: number;
  badges: number;
  achieverLabel: string;
  attendanceStatus: 'Present' | 'Absent';
  attendanceTime: string;
  attendanceRate: number;
  activeSubjectsCount: number;
  totalSubjectsCount: number;
  weeklyProgressPct: number;
  monthlyTuition: number;
  monthlyBus: number;
  oldBalance: number;
  advanceCredit: number;
  transport: TransportInfo;
  todayClasses: ClassPeriod[];
  timetable: DayRoutine[];
  homework: HomeworkItem[];
  coveredTopics: CoveredTopic[];
  subjects: SubjectInfo[];
  exams: Record<ExamTermKey, ExamResult>;
  yearlyGrowth: YearlyGrowthPoint[];
  subjectGrowth: SubjectGrowthPoint[];
  growthHeadline: string;
  prevClassLabel: string;
  currClassLabel: string;
  prevScoreText: string;
  currScoreText: string;
  prevPct: string;
  currPct: string;
  fees: FeeTransaction[];
  attendanceCalendar: AttendanceRecord[];
}

export interface NotificationPrefs {
  homeworkAlerts: boolean;
  busEtaAlerts: boolean;
  feeReminders: boolean;
  circularUpdates: boolean;
}
