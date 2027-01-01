enum AuthStage { splash, welcome, login, otp, authenticated }

enum ExamTermKey { first, mid, finalTerm }

enum NoticeCategory { homework, topic, bills, circular }

class ClassPeriod {
  final String id;
  final String subject;
  final String teacher;
  final String time;
  final String endTime;
  final String room;
  final String iconKey;
  final bool active;

  const ClassPeriod({
    required this.id,
    required this.subject,
    required this.teacher,
    required this.time,
    required this.endTime,
    required this.room,
    required this.iconKey,
    this.active = false,
  });
}

class DayRoutine {
  final String day;
  final List<ClassPeriod> periods;

  const DayRoutine({required this.day, required this.periods});
}

class HomeworkItem {
  final String id;
  final String subject;
  final String title;
  final String description;
  final String teacher;
  final String dueDate;
  final String? attachmentName;
  bool submitted;

  HomeworkItem({
    required this.id,
    required this.subject,
    required this.title,
    required this.description,
    required this.teacher,
    required this.dueDate,
    this.attachmentName,
    this.submitted = false,
  });
}

class CoveredTopic {
  final String id;
  final String subject;
  final String chapter;
  final String topic;
  final String teacher;
  final String time;
  final String summary;

  const CoveredTopic({
    required this.id,
    required this.subject,
    required this.chapter,
    required this.topic,
    required this.teacher,
    required this.time,
    required this.summary,
  });
}

class SubjectInfo {
  final String id;
  final String name;
  final String teacher;
  final String code;
  final int weeklyClasses;
  final int progress;
  final String nextTopic;
  final String iconKey;

  const SubjectInfo({
    required this.id,
    required this.name,
    required this.teacher,
    required this.code,
    required this.weeklyClasses,
    required this.progress,
    required this.nextTopic,
    required this.iconKey,
  });
}

class LibraryBook {
  final String id;
  final String title;
  final String author;
  final String subject;
  final int pages;
  final String level;
  final String description;

  const LibraryBook({
    required this.id,
    required this.title,
    required this.author,
    required this.subject,
    required this.pages,
    required this.level,
    required this.description,
  });
}

class ExamSubjectMark {
  final String name;
  final int? marks;
  final int max;

  const ExamSubjectMark({required this.name, this.marks, this.max = 100});
}

class ExamResult {
  final ExamTermKey key;
  final String label;
  final String title;
  final String status;
  final String totalMarks;
  final String percentage;
  final String grade;
  final String remarks;
  final List<ExamSubjectMark> subjects;

  const ExamResult({
    required this.key,
    required this.label,
    required this.title,
    required this.status,
    required this.totalMarks,
    required this.percentage,
    required this.grade,
    required this.remarks,
    required this.subjects,
  });
}

class YearlyGrowthPoint {
  final String year;
  final String cls;
  final double avg;
  final int total;
  final int max;
  final String delta;

  const YearlyGrowthPoint({
    required this.year,
    required this.cls,
    required this.avg,
    required this.total,
    required this.max,
    required this.delta,
  });
}

class SubjectGrowthPoint {
  final String name;
  final String short;
  final int prev;
  final int curr;

  const SubjectGrowthPoint({
    required this.name,
    required this.short,
    required this.prev,
    required this.curr,
  });
}

class FeeLineItem {
  final String label;
  final int amount;

  const FeeLineItem({required this.label, required this.amount});
}

class FeeTransaction {
  final String id;
  String title;
  final String subtitle;
  final int amount;
  String date;
  final String month;
  final String category;
  bool isPaid;
  String? receiptNo;
  String? paymentMethod;
  final List<FeeLineItem> breakdown;

  FeeTransaction({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.amount,
    required this.date,
    required this.month,
    required this.category,
    required this.isPaid,
    this.receiptNo,
    this.paymentMethod,
    this.breakdown = const [],
  });
}

class NoticeItem {
  final String id;
  final String dateGroup;
  final NoticeCategory category;
  final String badgeLabel;
  final String badgeTone;
  final String metaRight;
  final String title;
  final String summary;
  final String? fullText;
  final String? targetRoute;
  bool unread;

  NoticeItem({
    required this.id,
    required this.dateGroup,
    required this.category,
    required this.badgeLabel,
    required this.badgeTone,
    required this.metaRight,
    required this.title,
    required this.summary,
    this.fullText,
    this.targetRoute,
    this.unread = false,
  });
}

class BusStop {
  final String name;
  final String eta;
  final String distance;
  final String status; // passed | next | upcoming

  const BusStop({
    required this.name,
    required this.eta,
    required this.distance,
    required this.status,
  });
}

class TransportInfo {
  final String mode;
  final String busRoute;
  final String driverName;
  final String driverPhone;
  final String vehicleNumber;
  final String pickupTime;
  final String dropTime;
  final String schoolHours;
  final int etaMinutes;
  final String distanceLabel;
  final List<BusStop> stops;

  const TransportInfo({
    required this.mode,
    required this.busRoute,
    required this.driverName,
    required this.driverPhone,
    required this.vehicleNumber,
    required this.pickupTime,
    required this.dropTime,
    required this.schoolHours,
    required this.etaMinutes,
    required this.distanceLabel,
    required this.stops,
  });
}

class AttendanceDay {
  final int dayNum;
  final String date;
  final String status; // present | absent | holiday | weekend | upcoming
  final String? checkIn;
  final String? note;

  const AttendanceDay({
    required this.dayNum,
    required this.date,
    required this.status,
    this.checkIn,
    this.note,
  });
}

class StudentProfile {
  final String id;
  final String name;
  final String firstName;
  final String className;
  final String shortClass;
  final String section;
  final String rollNo;
  final String admissionNo;
  final String dob;
  final String bloodGroup;
  final String avatarAsset;
  final String parentName;
  final String parentPhone;
  final String emergencyPhone;
  final String schoolName;
  final String session;
  final int position;
  int points;
  final int badges;
  final String achieverLabel;
  final String attendanceStatus;
  final String attendanceTime;
  final int attendanceRate;
  final int activeSubjectsCount;
  final int totalSubjectsCount;
  final int weeklyProgressPct;
  final int monthlyTuition;
  final int monthlyBus;
  int oldBalance;
  int advanceCredit;
  final TransportInfo transport;
  final List<ClassPeriod> todayClasses;
  final List<DayRoutine> timetable;
  final List<HomeworkItem> homework;
  final List<CoveredTopic> coveredTopics;
  final List<SubjectInfo> subjects;
  final Map<ExamTermKey, ExamResult> exams;
  final List<YearlyGrowthPoint> yearlyGrowth;
  final List<SubjectGrowthPoint> subjectGrowth;
  final String growthHeadline;
  final String prevClassLabel;
  final String currClassLabel;
  final String prevScoreText;
  final String currScoreText;
  final String prevPct;
  final String currPct;
  final List<FeeTransaction> fees;
  final List<AttendanceDay> attendanceCalendar;

  StudentProfile({
    required this.id,
    required this.name,
    required this.firstName,
    required this.className,
    required this.shortClass,
    required this.section,
    required this.rollNo,
    required this.admissionNo,
    required this.dob,
    required this.bloodGroup,
    required this.avatarAsset,
    required this.parentName,
    required this.parentPhone,
    required this.emergencyPhone,
    required this.schoolName,
    required this.session,
    required this.position,
    required this.points,
    required this.badges,
    required this.achieverLabel,
    required this.attendanceStatus,
    required this.attendanceTime,
    required this.attendanceRate,
    required this.activeSubjectsCount,
    required this.totalSubjectsCount,
    required this.weeklyProgressPct,
    required this.monthlyTuition,
    required this.monthlyBus,
    required this.oldBalance,
    required this.advanceCredit,
    required this.transport,
    required this.todayClasses,
    required this.timetable,
    required this.homework,
    required this.coveredTopics,
    required this.subjects,
    required this.exams,
    required this.yearlyGrowth,
    required this.subjectGrowth,
    required this.growthHeadline,
    required this.prevClassLabel,
    required this.currClassLabel,
    required this.prevScoreText,
    required this.currScoreText,
    required this.prevPct,
    required this.currPct,
    required this.fees,
    required this.attendanceCalendar,
  });

  int get totalDue {
    final unpaid = fees.where((f) => !f.isPaid).fold<int>(0, (sum, f) => sum + f.amount);
    return oldBalance + unpaid;
  }

  int get unpaidSum =>
      fees.where((f) => !f.isPaid).fold<int>(0, (sum, f) => sum + f.amount);
}
