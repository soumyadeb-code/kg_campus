import '../models/campus_models.dart';

class SchoolInfo {
  SchoolInfo._();

  static const name = 'Oakridge Public School';
  static const platform = 'KG Campus';
  static const vendor = 'ShikshaDuar';
  static const location = 'Indiranagar, Bengaluru';
  static const session = 'Session 2026–27';
  static const officePhone = '+91 80 4123 7890';
  static const officeEmail = 'office@oakridgepublic.edu.in';
  static const officeHours = 'Mon – Sat · 8:30 AM – 3:30 PM';
  static const address = '12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038';

  static const welcomeImage = 'assets/images/welcome_school_campus.jpg';
  static const crestImage = 'assets/images/oakridge_school_crest.jpg';
  static const aaravImage = 'assets/images/student_aarav.jpg';
  static const ananyaImage = 'assets/images/student_ananya.jpg';
}

List<AttendanceDay> _buildJanuary2027(List<int> absentDays, List<int> holidays) {
  final list = <AttendanceDay>[];
  for (int d = 1; d <= 31; d++) {
    final weekday = (5 + (d - 1)) % 7; // Jan 1 2027 is Friday
    final dateStr = '${d.toString().padLeft(2, '0')} Jan 2027';
    if (d == 1) {
      list.add(AttendanceDay(
        dayNum: d,
        date: dateStr,
        status: 'present',
        checkIn: '08:12 AM',
        note: 'Checked in at Gate 2',
      ));
    } else if (weekday == 0) {
      list.add(AttendanceDay(
        dayNum: d,
        date: dateStr,
        status: 'weekend',
        note: 'Sunday Holiday',
      ));
    } else if (holidays.contains(d)) {
      list.add(AttendanceDay(
        dayNum: d,
        date: dateStr,
        status: 'holiday',
        note: d == 14 ? 'Makar Sankranti' : 'Republic Day',
      ));
    } else if (absentDays.contains(d)) {
      list.add(AttendanceDay(
        dayNum: d,
        date: dateStr,
        status: 'absent',
        note: 'Leave approved',
      ));
    } else {
      list.add(AttendanceDay(dayNum: d, date: dateStr, status: 'upcoming'));
    }
  }
  return list;
}

const _sharedStops = [
  BusStop(name: 'Domlur Flyover Stop', eta: '09:42 AM', distance: '3.4 km away', status: 'passed'),
  BusStop(name: 'CMH Road Metro Gate', eta: '09:50 AM', distance: '2.1 km away', status: 'passed'),
  BusStop(name: 'Indiranagar 100 Feet Rd', eta: '09:55 AM', distance: '800 m · Live', status: 'next'),
  BusStop(name: '12th Main Park Corner (Home)', eta: '10:00 AM', distance: '1.2 km', status: 'upcoming'),
  BusStop(name: 'Oakridge Public School', eta: '10:15 AM', distance: 'Campus Gate 1', status: 'upcoming'),
];

List<StudentProfile> buildInitialStudents() {
  return [
    StudentProfile(
      id: 'aarav',
      name: 'Aarav Sharma',
      firstName: 'Aarav',
      className: 'Class 5',
      shortClass: 'Class 5-A',
      section: 'A',
      rollNo: '14',
      admissionNo: 'KGC-2041',
      dob: '14 Aug 2016',
      bloodGroup: 'O Positive',
      avatarAsset: SchoolInfo.aaravImage,
      parentName: 'Vikram Sharma',
      parentPhone: '+91 98765 43210',
      emergencyPhone: '+91 98765 11223',
      schoolName: SchoolInfo.name,
      session: SchoolInfo.session,
      position: 1,
      points: 240,
      badges: 8,
      achieverLabel: 'Star Achiever',
      attendanceStatus: 'Present',
      attendanceTime: '08:12 AM',
      attendanceRate: 96,
      activeSubjectsCount: 4,
      totalSubjectsCount: 6,
      weeklyProgressPct: 78,
      monthlyTuition: 500,
      monthlyBus: 550,
      oldBalance: 400,
      advanceCredit: 500,
      transport: const TransportInfo(
        mode: 'Car',
        busRoute: 'School Bus · Route 4',
        driverName: 'Ramesh Kumar',
        driverPhone: '+91 98450 12345',
        vehicleNumber: 'KA-03-AG-4108',
        pickupTime: '10:00 AM',
        dropTime: '2:00 PM',
        schoolHours: '11:00 AM – 2:00 PM',
        etaMinutes: 5,
        distanceLabel: '800 m · 100 Feet Rd',
        stops: _sharedStops,
      ),
      todayClasses: const [
        ClassPeriod(id: 'p1', subject: 'Mathematics', teacher: 'Mrs. Kavita Rao', time: '11:00 AM', endTime: '11:35 AM', room: 'Room 204', iconKey: 'calculate', active: true),
        ClassPeriod(id: 'p2', subject: 'Science', teacher: 'Mr. Rajesh Verma', time: '11:35 AM', endTime: '12:10 PM', room: 'Lab 1', iconKey: 'science'),
        ClassPeriod(id: 'p3', subject: 'English', teacher: 'Ms. Priya Nair', time: '12:10 PM', endTime: '12:45 PM', room: 'Room 204', iconKey: 'book'),
      ],
      timetable: const [
        DayRoutine(day: 'Monday', periods: [
          ClassPeriod(id: 'm1', subject: 'Mathematics', teacher: 'Mrs. Kavita Rao', time: '11:00 AM', endTime: '11:35 AM', room: 'Room 204', iconKey: 'calculate', active: true),
          ClassPeriod(id: 'm2', subject: 'Science', teacher: 'Mr. Rajesh Verma', time: '11:35 AM', endTime: '12:10 PM', room: 'Lab 1', iconKey: 'science'),
          ClassPeriod(id: 'm3', subject: 'English', teacher: 'Ms. Priya Nair', time: '12:10 PM', endTime: '12:45 PM', room: 'Room 204', iconKey: 'book'),
          ClassPeriod(id: 'm4', subject: 'Hindi', teacher: 'Mrs. Sunita Joshi', time: '01:00 PM', endTime: '01:30 PM', room: 'Room 204', iconKey: 'languages'),
          ClassPeriod(id: 'm5', subject: 'EVS', teacher: 'Mr. Anil Menon', time: '01:30 PM', endTime: '02:00 PM', room: 'Room 204', iconKey: 'globe'),
        ]),
        DayRoutine(day: 'Tuesday', periods: [
          ClassPeriod(id: 't1', subject: 'English', teacher: 'Ms. Priya Nair', time: '11:00 AM', endTime: '11:35 AM', room: 'Room 204', iconKey: 'book'),
          ClassPeriod(id: 't2', subject: 'Mathematics', teacher: 'Mrs. Kavita Rao', time: '11:35 AM', endTime: '12:10 PM', room: 'Room 204', iconKey: 'calculate'),
          ClassPeriod(id: 't3', subject: 'Art & Craft', teacher: 'Ms. Neha Kapoor', time: '12:10 PM', endTime: '12:45 PM', room: 'Studio B', iconKey: 'palette'),
          ClassPeriod(id: 't4', subject: 'Science', teacher: 'Mr. Rajesh Verma', time: '01:00 PM', endTime: '01:30 PM', room: 'Lab 1', iconKey: 'science'),
        ]),
        DayRoutine(day: 'Wednesday', periods: [
          ClassPeriod(id: 'w1', subject: 'Science', teacher: 'Mr. Rajesh Verma', time: '11:00 AM', endTime: '11:35 AM', room: 'Lab 1', iconKey: 'science'),
          ClassPeriod(id: 'w2', subject: 'Hindi', teacher: 'Mrs. Sunita Joshi', time: '11:35 AM', endTime: '12:10 PM', room: 'Room 204', iconKey: 'languages'),
          ClassPeriod(id: 'w3', subject: 'Mathematics', teacher: 'Mrs. Kavita Rao', time: '12:10 PM', endTime: '12:45 PM', room: 'Room 204', iconKey: 'calculate'),
        ]),
        DayRoutine(day: 'Thursday', periods: [
          ClassPeriod(id: 'th1', subject: 'EVS', teacher: 'Mr. Anil Menon', time: '11:00 AM', endTime: '11:35 AM', room: 'Room 204', iconKey: 'globe'),
          ClassPeriod(id: 'th2', subject: 'Mathematics', teacher: 'Mrs. Kavita Rao', time: '11:35 AM', endTime: '12:10 PM', room: 'Room 204', iconKey: 'calculate'),
          ClassPeriod(id: 'th3', subject: 'English', teacher: 'Ms. Priya Nair', time: '12:10 PM', endTime: '12:45 PM', room: 'Room 204', iconKey: 'book'),
        ]),
        DayRoutine(day: 'Friday', periods: [
          ClassPeriod(id: 'f1', subject: 'Mathematics', teacher: 'Mrs. Kavita Rao', time: '11:00 AM', endTime: '11:35 AM', room: 'Room 204', iconKey: 'calculate'),
          ClassPeriod(id: 'f2', subject: 'Art & Craft', teacher: 'Ms. Neha Kapoor', time: '11:35 AM', endTime: '12:10 PM', room: 'Studio B', iconKey: 'palette'),
          ClassPeriod(id: 'f3', subject: 'Games & PT', teacher: 'Coach Vikram', time: '12:10 PM', endTime: '12:45 PM', room: 'Playground', iconKey: 'trophy'),
        ]),
      ],
      homework: [
        HomeworkItem(
          id: 'hw1',
          subject: 'Mathematics',
          title: 'Fractions Exercise 4.2',
          description: 'Solve questions 1 to 10 in your ruled notebook showing step-by-step simplification.',
          teacher: 'Mrs. Kavita Rao',
          dueDate: '03 Jan 2027',
          attachmentName: 'Ex_4_2_Worksheet.pdf',
          submitted: false,
        ),
        HomeworkItem(
          id: 'hw2',
          subject: 'Science',
          title: 'Parts of a Leaf Diagram',
          description: 'Draw and neatly label the blade, midrib, veins, and petiole in your science scrapbook.',
          teacher: 'Mr. Rajesh Verma',
          dueDate: '04 Jan 2027',
          attachmentName: 'Leaf_Structure_Guide.pdf',
          submitted: false,
        ),
        HomeworkItem(
          id: 'hw3',
          subject: 'English',
          title: 'Paragraph on Winter Morning',
          description: 'Write a 120-word descriptive paragraph using five new adjectives from Chapter 6.',
          teacher: 'Ms. Priya Nair',
          dueDate: '31 Dec 2026',
          submitted: true,
        ),
      ],
      coveredTopics: const [
        CoveredTopic(id: 'tc1', subject: 'Mathematics', chapter: 'Ch 4 · Fractions', topic: 'Equivalent Fractions & Simplifying', teacher: 'Mrs. Kavita Rao', time: '11:00 AM', summary: 'Practiced visual fraction strips and reducing fractions using HCF.'),
        CoveredTopic(id: 'tc2', subject: 'Science', chapter: 'Ch 5 · Plant Life', topic: 'Photosynthesis & Leaf Parts', teacher: 'Mr. Rajesh Verma', time: '11:35 AM', summary: 'Observed leaf samples under hand lens and discussed chlorophyll.'),
        CoveredTopic(id: 'tc3', subject: 'English', chapter: 'Ch 6 · Prose', topic: 'The Clever Sparrow Reading', teacher: 'Ms. Priya Nair', time: '12:10 PM', summary: 'Group loud reading, vocabulary discussion, and comprehension prompts.'),
        CoveredTopic(id: 'tc4', subject: 'Hindi', chapter: 'Ch 7 · Vyakaran', topic: 'Sangya ke Bhed (Nouns)', teacher: 'Mrs. Sunita Joshi', time: '01:00 PM', summary: 'Identified proper, common, and abstract noun examples.'),
        CoveredTopic(id: 'tc5', subject: 'EVS', chapter: 'Ch 8 · Our Earth', topic: 'Conserving Water at Home', teacher: 'Mr. Anil Menon', time: '01:30 PM', summary: 'Listed 5 simple rainwater harvesting habits students can adopt.'),
      ],
      subjects: const [
        SubjectInfo(id: 'sub1', name: 'Mathematics', teacher: 'Mrs. Kavita Rao', code: 'MTH-501', weeklyClasses: 6, progress: 84, nextTopic: 'Adding Unlike Fractions', iconKey: 'calculate'),
        SubjectInfo(id: 'sub2', name: 'Science', teacher: 'Mr. Rajesh Verma', code: 'SCI-502', weeklyClasses: 5, progress: 78, nextTopic: 'Seed Dispersal', iconKey: 'science'),
        SubjectInfo(id: 'sub3', name: 'English', teacher: 'Ms. Priya Nair', code: 'ENG-503', weeklyClasses: 5, progress: 82, nextTopic: 'Adverbs & Prepositions', iconKey: 'book'),
        SubjectInfo(id: 'sub4', name: 'Hindi', teacher: 'Mrs. Sunita Joshi', code: 'HIN-504', weeklyClasses: 4, progress: 74, nextTopic: 'Sarvanam Practice', iconKey: 'languages'),
        SubjectInfo(id: 'sub5', name: 'EVS', teacher: 'Mr. Anil Menon', code: 'EVS-505', weeklyClasses: 3, progress: 72, nextTopic: 'Renewable Energy', iconKey: 'globe'),
        SubjectInfo(id: 'sub6', name: 'Art & Craft', teacher: 'Ms. Neha Kapoor', code: 'ART-506', weeklyClasses: 2, progress: 90, nextTopic: 'Watercolor Landscapes', iconKey: 'palette'),
      ],
      exams: const {
        ExamTermKey.first: ExamResult(
          key: ExamTermKey.first,
          label: '1st Term',
          title: '1st Term Result',
          status: 'Published',
          totalMarks: '425/500',
          percentage: '85.0%',
          grade: 'A',
          remarks: 'Consistent classroom participation and strong analytical thinking.',
          subjects: [
            ExamSubjectMark(name: 'Mathematics', marks: 92),
            ExamSubjectMark(name: 'Science', marks: 85),
            ExamSubjectMark(name: 'English', marks: 88),
            ExamSubjectMark(name: 'Hindi', marks: 80),
            ExamSubjectMark(name: 'EVS', marks: 80),
          ],
        ),
        ExamTermKey.mid: ExamResult(
          key: ExamTermKey.mid,
          label: 'Mid-Term',
          title: 'Mid-Term Result',
          status: 'Published',
          totalMarks: '448/500',
          percentage: '89.6%',
          grade: 'A',
          remarks: 'Excellent improvement across Science and Hindi. Keep shining!',
          subjects: [
            ExamSubjectMark(name: 'Mathematics', marks: 94),
            ExamSubjectMark(name: 'Science', marks: 90),
            ExamSubjectMark(name: 'English', marks: 86),
            ExamSubjectMark(name: 'Hindi', marks: 90),
            ExamSubjectMark(name: 'EVS', marks: 88),
          ],
        ),
        ExamTermKey.finalTerm: ExamResult(
          key: ExamTermKey.finalTerm,
          label: 'Final',
          title: 'Final Result',
          status: 'Pending',
          totalMarks: '—',
          percentage: '—',
          grade: '—',
          remarks: 'Final examinations begin in March 2027. Report cards publish on 28 Mar 2027.',
          subjects: [
            ExamSubjectMark(name: 'Mathematics'),
            ExamSubjectMark(name: 'Science'),
            ExamSubjectMark(name: 'English'),
            ExamSubjectMark(name: 'Hindi'),
            ExamSubjectMark(name: 'EVS'),
          ],
        ),
      },
      yearlyGrowth: const [
        YearlyGrowthPoint(year: '2023', cls: 'Class I', avg: 75.0, total: 375, max: 500, delta: 'Base'),
        YearlyGrowthPoint(year: '2024', cls: 'Class II', avg: 78.4, total: 392, max: 500, delta: '+3.4%'),
        YearlyGrowthPoint(year: '2025', cls: 'Class III', avg: 81.4, total: 407, max: 500, delta: '+3.0%'),
        YearlyGrowthPoint(year: '2026', cls: 'Class IV', avg: 85.2, total: 426, max: 500, delta: '+3.8%'),
        YearlyGrowthPoint(year: '2027', cls: 'Class V', avg: 89.6, total: 448, max: 500, delta: '+4.4%'),
      ],
      subjectGrowth: const [
        SubjectGrowthPoint(name: 'Mathematics', short: 'Math', prev: 84, curr: 94),
        SubjectGrowthPoint(name: 'Science', short: 'Sci', prev: 82, curr: 90),
        SubjectGrowthPoint(name: 'English', short: 'Eng', prev: 80, curr: 86),
        SubjectGrowthPoint(name: 'Hindi', short: 'Hin', prev: 81, curr: 90),
        SubjectGrowthPoint(name: 'EVS', short: 'EVS', prev: 80, curr: 88),
      ],
      growthHeadline: '+14.6%',
      prevClassLabel: '2023 Avg (Class I)',
      currClassLabel: '2027 Avg (Class V)',
      prevScoreText: '375 / 500 Marks',
      currScoreText: '448 / 500 Marks',
      prevPct: '75.0%',
      currPct: '89.6%',
      fees: [
        FeeTransaction(
          id: 'fee-feb',
          title: 'February 2027 Due',
          subtitle: 'Tuition ₹500 + Bus ₹550',
          amount: 1050,
          date: '10 Feb 2027',
          month: 'February 2027',
          category: 'Monthly Fee',
          isPaid: false,
          breakdown: const [
            FeeLineItem(label: 'Tuition Fee', amount: 500),
            FeeLineItem(label: 'Bus Transport (Route 4)', amount: 550),
          ],
        ),
        FeeTransaction(
          id: 'fee-jan',
          title: 'January 2027 Due',
          subtitle: 'Tuition ₹500 + Bus ₹550',
          amount: 1050,
          date: '10 Jan 2027',
          month: 'January 2027',
          category: 'Monthly Fee',
          isPaid: false,
          breakdown: const [
            FeeLineItem(label: 'Tuition Fee', amount: 500),
            FeeLineItem(label: 'Bus Transport (Route 4)', amount: 550),
          ],
        ),
        FeeTransaction(
          id: 'fee-inv',
          title: 'Inventory Bill',
          subtitle: 'Uniform & Books',
          amount: 1200,
          date: '05 Dec 2026',
          month: 'December 2026',
          category: 'Inventory',
          isPaid: true,
          receiptNo: 'RCP-2026-0842',
          paymentMethod: 'UPI · Google Pay',
          breakdown: const [
            FeeLineItem(label: 'Winter Uniform Set', amount: 750),
            FeeLineItem(label: 'Term 2 Workbook Bundle', amount: 450),
          ],
        ),
        FeeTransaction(
          id: 'fee-srv',
          title: 'Service Bill',
          subtitle: 'ID Card & Lab',
          amount: 350,
          date: '18 Nov 2026',
          month: 'November 2026',
          category: 'Service',
          isPaid: true,
          receiptNo: 'RCP-2026-0719',
          paymentMethod: 'UPI · PhonePe',
          breakdown: const [
            FeeLineItem(label: 'Smart Student ID Card', amount: 150),
            FeeLineItem(label: 'Science Lab Consumables', amount: 200),
          ],
        ),
        FeeTransaction(
          id: 'fee-adm',
          title: 'Admission & Registration',
          subtitle: 'Session 2026–27',
          amount: 3500,
          date: '10 Apr 2026',
          month: 'April 2026',
          category: 'Admission',
          isPaid: true,
          receiptNo: 'RCP-2026-0114',
          paymentMethod: 'Net Banking · HDFC',
          breakdown: const [
            FeeLineItem(label: 'Annual Registration', amount: 2000),
            FeeLineItem(label: 'Campus Activity Fund', amount: 1500),
          ],
        ),
      ],
      attendanceCalendar: _buildJanuary2027([12], [14, 26]),
    ),
    StudentProfile(
      id: 'ananya',
      name: 'Ananya Sharma',
      firstName: 'Ananya',
      className: 'Class 2',
      shortClass: 'Class 2-B',
      section: 'B',
      rollNo: '07',
      admissionNo: 'KGC-2418',
      dob: '03 Mar 2019',
      bloodGroup: 'B Positive',
      avatarAsset: SchoolInfo.ananyaImage,
      parentName: 'Vikram Sharma',
      parentPhone: '+91 98765 43210',
      emergencyPhone: '+91 98765 11223',
      schoolName: SchoolInfo.name,
      session: SchoolInfo.session,
      position: 2,
      points: 195,
      badges: 6,
      achieverLabel: 'Bright Reader',
      attendanceStatus: 'Present',
      attendanceTime: '08:15 AM',
      attendanceRate: 98,
      activeSubjectsCount: 4,
      totalSubjectsCount: 5,
      weeklyProgressPct: 86,
      monthlyTuition: 450,
      monthlyBus: 550,
      oldBalance: 0,
      advanceCredit: 250,
      transport: const TransportInfo(
        mode: 'Bus',
        busRoute: 'School Bus · Route 4',
        driverName: 'Ramesh Kumar',
        driverPhone: '+91 98450 12345',
        vehicleNumber: 'KA-03-AG-4108',
        pickupTime: '10:00 AM',
        dropTime: '2:00 PM',
        schoolHours: '11:00 AM – 2:00 PM',
        etaMinutes: 5,
        distanceLabel: '800 m · 100 Feet Rd',
        stops: _sharedStops,
      ),
      todayClasses: const [
        ClassPeriod(id: 'ap1', subject: 'Phonics & Reading', teacher: 'Ms. Meera Iyer', time: '11:00 AM', endTime: '11:35 AM', room: 'Room 106', iconKey: 'book', active: true),
        ClassPeriod(id: 'ap2', subject: 'Numbers Fun', teacher: 'Mrs. Deepa Nair', time: '11:35 AM', endTime: '12:10 PM', room: 'Room 106', iconKey: 'calculate'),
        ClassPeriod(id: 'ap3', subject: 'Art & Clay', teacher: 'Ms. Neha Kapoor', time: '12:10 PM', endTime: '12:45 PM', room: 'Studio A', iconKey: 'palette'),
      ],
      timetable: const [
        DayRoutine(day: 'Monday', periods: [
          ClassPeriod(id: 'am1', subject: 'Phonics & Reading', teacher: 'Ms. Meera Iyer', time: '11:00 AM', endTime: '11:35 AM', room: 'Room 106', iconKey: 'book', active: true),
          ClassPeriod(id: 'am2', subject: 'Numbers Fun', teacher: 'Mrs. Deepa Nair', time: '11:35 AM', endTime: '12:10 PM', room: 'Room 106', iconKey: 'calculate'),
          ClassPeriod(id: 'am3', subject: 'Art & Clay', teacher: 'Ms. Neha Kapoor', time: '12:10 PM', endTime: '12:45 PM', room: 'Studio A', iconKey: 'palette'),
        ]),
        DayRoutine(day: 'Tuesday', periods: [
          ClassPeriod(id: 'at1', subject: 'Numbers Fun', teacher: 'Mrs. Deepa Nair', time: '11:00 AM', endTime: '11:35 AM', room: 'Room 106', iconKey: 'calculate'),
          ClassPeriod(id: 'at2', subject: 'Phonics & Reading', teacher: 'Ms. Meera Iyer', time: '11:35 AM', endTime: '12:10 PM', room: 'Room 106', iconKey: 'book'),
        ]),
      ],
      homework: [
        HomeworkItem(
          id: 'ahw1',
          subject: 'Phonics & Reading',
          title: 'Read Story Pages 12–14',
          description: 'Read aloud with a parent and circle five rhyming word pairs.',
          teacher: 'Ms. Meera Iyer',
          dueDate: '03 Jan 2027',
          submitted: false,
        ),
        HomeworkItem(
          id: 'ahw2',
          subject: 'Numbers Fun',
          title: 'Skip Counting by 2s and 5s',
          description: 'Color the number train worksheet up to 50.',
          teacher: 'Mrs. Deepa Nair',
          dueDate: '02 Jan 2027',
          submitted: true,
        ),
      ],
      coveredTopics: const [
        CoveredTopic(id: 'atc1', subject: 'Phonics & Reading', chapter: 'Unit 4', topic: 'Long Vowel "ee" and "ea" Words', teacher: 'Ms. Meera Iyer', time: '11:00 AM', summary: 'Flashcard word race and short rhyming sentences.'),
        CoveredTopic(id: 'atc2', subject: 'Numbers Fun', chapter: 'Unit 5', topic: 'Subtraction on a Number Line', teacher: 'Mrs. Deepa Nair', time: '11:35 AM', summary: 'Hopping backward on the floor number mat.'),
      ],
      subjects: const [
        SubjectInfo(id: 'asub1', name: 'Phonics & Reading', teacher: 'Ms. Meera Iyer', code: 'ENG-201', weeklyClasses: 5, progress: 91, nextTopic: 'Story Retelling', iconKey: 'book'),
        SubjectInfo(id: 'asub2', name: 'Numbers Fun', teacher: 'Mrs. Deepa Nair', code: 'MTH-202', weeklyClasses: 5, progress: 84, nextTopic: 'Measuring Lengths', iconKey: 'calculate'),
        SubjectInfo(id: 'asub3', name: 'Nature Study', teacher: 'Mr. Anil Menon', code: 'EVS-203', weeklyClasses: 3, progress: 80, nextTopic: 'Seasons of India', iconKey: 'globe'),
      ],
      exams: const {
        ExamTermKey.first: ExamResult(
          key: ExamTermKey.first,
          label: '1st Term',
          title: '1st Term Result',
          status: 'Published',
          totalMarks: '262/300',
          percentage: '87.3%',
          grade: 'A',
          remarks: 'Joyful learner with wonderful storytelling expression.',
          subjects: [
            ExamSubjectMark(name: 'English', marks: 90),
            ExamSubjectMark(name: 'Mathematics', marks: 88),
            ExamSubjectMark(name: 'Nature Study', marks: 84),
          ],
        ),
        ExamTermKey.mid: ExamResult(
          key: ExamTermKey.mid,
          label: 'Mid-Term',
          title: 'Mid-Term Result',
          status: 'Published',
          totalMarks: '274/300',
          percentage: '91.3%',
          grade: 'A+',
          remarks: 'Outstanding progress in reading fluency and craft!',
          subjects: [
            ExamSubjectMark(name: 'English', marks: 94),
            ExamSubjectMark(name: 'Mathematics', marks: 91),
            ExamSubjectMark(name: 'Nature Study', marks: 89),
          ],
        ),
        ExamTermKey.finalTerm: ExamResult(
          key: ExamTermKey.finalTerm,
          label: 'Final',
          title: 'Final Result',
          status: 'Pending',
          totalMarks: '—',
          percentage: '—',
          grade: '—',
          remarks: 'Final assessment scheduled for March 2027.',
          subjects: [
            ExamSubjectMark(name: 'English'),
            ExamSubjectMark(name: 'Mathematics'),
            ExamSubjectMark(name: 'Nature Study'),
          ],
        ),
      },
      yearlyGrowth: const [
        YearlyGrowthPoint(year: '2025', cls: 'UKG', avg: 82.0, total: 246, max: 300, delta: 'Base'),
        YearlyGrowthPoint(year: '2026', cls: 'Class I', avg: 86.7, total: 260, max: 300, delta: '+4.7%'),
        YearlyGrowthPoint(year: '2027', cls: 'Class II', avg: 91.3, total: 274, max: 300, delta: '+4.6%'),
      ],
      subjectGrowth: const [
        SubjectGrowthPoint(name: 'English', short: 'Eng', prev: 88, curr: 94),
        SubjectGrowthPoint(name: 'Mathematics', short: 'Math', prev: 85, curr: 91),
        SubjectGrowthPoint(name: 'Nature Study', short: 'EVS', prev: 84, curr: 89),
      ],
      growthHeadline: '+9.3%',
      prevClassLabel: '2025 Avg (UKG)',
      currClassLabel: '2027 Avg (Class II)',
      prevScoreText: '246 / 300 Marks',
      currScoreText: '274 / 300 Marks',
      prevPct: '82.0%',
      currPct: '91.3%',
      fees: [
        FeeTransaction(
          id: 'afee-jan',
          title: 'January 2027 Due',
          subtitle: 'Tuition ₹450 + Bus ₹550',
          amount: 1000,
          date: '10 Jan 2027',
          month: 'January 2027',
          category: 'Monthly Fee',
          isPaid: false,
          breakdown: const [
            FeeLineItem(label: 'Tuition Fee', amount: 450),
            FeeLineItem(label: 'Bus Transport (Route 4)', amount: 550),
          ],
        ),
        FeeTransaction(
          id: 'afee-dec',
          title: 'December 2026 Fee',
          subtitle: 'Tuition ₹450 + Bus ₹550',
          amount: 1000,
          date: '05 Dec 2026',
          month: 'December 2026',
          category: 'Monthly Fee',
          isPaid: true,
          receiptNo: 'RCP-2026-0843',
          paymentMethod: 'UPI · Google Pay',
          breakdown: const [
            FeeLineItem(label: 'Tuition Fee', amount: 450),
            FeeLineItem(label: 'Bus Transport (Route 4)', amount: 550),
          ],
        ),
      ],
      attendanceCalendar: _buildJanuary2027([], [14, 26]),
    ),
  ];
}

List<NoticeItem> buildInitialNotices() {
  return [
    NoticeItem(
      id: 'n1',
      dateGroup: '01 Jan 2027 · Today',
      category: NoticeCategory.homework,
      badgeLabel: 'Homework',
      badgeTone: 'warning',
      metaRight: '2 Pending',
      title: 'Math & Science Homework Assigned',
      summary: 'Fractions Ex 4.2 (Due 03 Jan) and Parts of a Leaf Diagram (Due 04 Jan).',
      targetRoute: 'homework',
      unread: true,
    ),
    NoticeItem(
      id: 'n2',
      dateGroup: '01 Jan 2027 · Today',
      category: NoticeCategory.topic,
      badgeLabel: 'Topic Cover',
      badgeTone: 'primary',
      metaRight: '5 Subjects',
      title: "Today's Class Topics Updated",
      summary: 'Math, Science, English, Hindi & EVS topics covered in class today.',
      targetRoute: 'topics',
      unread: true,
    ),
    NoticeItem(
      id: 'n3',
      dateGroup: '01 Jan 2027 · Today',
      category: NoticeCategory.circular,
      badgeLabel: 'Important',
      badgeTone: 'error',
      metaRight: "Principal's Office",
      title: 'Winter School Timings & Transport',
      summary: 'School hours are 11:00 AM to 2:00 PM. Pickup at 10:00 AM and drop at 2:00 PM.',
      fullText:
          'Dear Parents, due to crisp morning winter temperatures in Bengaluru, primary wing school timings for January 2027 remain 11:00 AM to 2:00 PM. School Bus Route 4 reaches 12th Main Park Corner at 10:00 AM and drops back at 2:00 PM. Please send students in warm navy sweaters along with their ID cards.',
      unread: true,
    ),
    NoticeItem(
      id: 'n4',
      dateGroup: '05 Dec 2026',
      category: NoticeCategory.bills,
      badgeLabel: 'Bill Paid',
      badgeTone: 'primary',
      metaRight: '₹1,200',
      title: 'Inventory Bill Payment Confirmed',
      summary: 'Uniform & Books receipt is ready to download in Fees & Payments.',
      targetRoute: 'fees',
      unread: false,
    ),
    NoticeItem(
      id: 'n5',
      dateGroup: '18 Nov 2026',
      category: NoticeCategory.bills,
      badgeLabel: 'Bill Paid',
      badgeTone: 'primary',
      metaRight: '₹350',
      title: 'Service Bill Payment Confirmed',
      summary: 'ID Card & Lab fee paid. Tap to view receipt.',
      targetRoute: 'fees',
      unread: false,
    ),
  ];
}

const kLibraryBooks = [
  LibraryBook(
    id: 'lib1',
    title: 'Fractions Made Joyful',
    author: 'Dr. Kavita Rao',
    subject: 'Mathematics',
    pages: 48,
    level: 'Class 4–6',
    description: 'Visual puzzles and everyday stories to master fractions and decimals.',
  ),
  LibraryBook(
    id: 'lib2',
    title: 'Wonders of Green Leaves',
    author: 'Rajesh Verma',
    subject: 'Science',
    pages: 36,
    level: 'Class 5',
    description: 'Illustrated guide to photosynthesis, native trees, and leaf experiments.',
  ),
  LibraryBook(
    id: 'lib3',
    title: 'Stories from the Banyan Tree',
    author: 'Priya Nair',
    subject: 'English',
    pages: 64,
    level: 'Class 3–5',
    description: 'Short tales that build vocabulary, empathy, and expressive reading fluency.',
  ),
  LibraryBook(
    id: 'lib4',
    title: 'Saving Every Raindrop',
    author: 'Anil Menon',
    subject: 'EVS',
    pages: 32,
    level: 'Class 4–5',
    description: 'Simple eco-projects families can try together at home.',
  ),
];
