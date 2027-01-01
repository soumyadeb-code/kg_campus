import 'dart:math';
import 'package:flutter/material.dart';
import '../data/campus_data.dart';
import '../models/campus_models.dart';

class CampusController extends ChangeNotifier {
  AuthStage _authStage = AuthStage.splash;
  int _tabIndex = 0; // 0: Home, 1: Academics, 2: Games, 3: Profile
  bool _darkMode = false;

  String _schoolId = '24KR007';
  String _phone = '+91 98765 43210';

  final List<StudentProfile> students = buildInitialStudents();
  String _selectedChildId = 'aarav';

  final List<NoticeItem> notices = buildInitialNotices();

  bool homeworkAlerts = true;
  bool busEtaAlerts = true;
  bool feeReminders = true;
  bool circularUpdates = true;

  int mathBestScore = 120;
  int memoryBestScore = 80;

  AuthStage get authStage => _authStage;
  int get tabIndex => _tabIndex;
  bool get darkMode => _darkMode;
  String get schoolId => _schoolId;
  String get phone => _phone;

  StudentProfile get activeStudent => students.firstWhere(
        (s) => s.id == _selectedChildId,
        orElse: () => students.first,
      );

  int get unreadNoticeCount => notices.where((n) => n.unread).length;

  void setAuthStage(AuthStage stage) {
    _authStage = stage;
    if (stage == AuthStage.authenticated) {
      _tabIndex = 0;
    }
    notifyListeners();
  }

  void setLoginCredentials(String id, String phone) {
    _schoolId = id.trim().toUpperCase();
    _phone = phone.trim();
    notifyListeners();
  }

  void setTabIndex(int idx) {
    _tabIndex = idx;
    notifyListeners();
  }

  void selectChild(String id) {
    if (_selectedChildId == id) return;
    _selectedChildId = id;
    notifyListeners();
  }

  void toggleDarkMode(bool value) {
    _darkMode = value;
    notifyListeners();
  }

  void markNoticeRead(String id) {
    for (final n in notices) {
      if (n.id == id) {
        n.unread = false;
        break;
      }
    }
    notifyListeners();
  }

  void markAllNoticesRead() {
    for (final n in notices) {
      n.unread = false;
    }
    notifyListeners();
  }

  bool toggleHomework(String hwId) {
    for (final hw in activeStudent.homework) {
      if (hw.id == hwId) {
        hw.submitted = !hw.submitted;
        notifyListeners();
        return hw.submitted;
      }
    }
    return false;
  }

  String payFees({
    required bool payAll,
    List<String> feeIds = const [],
    required String method,
    required bool useAdvance,
  }) {
    final stu = activeStudent;
    final receiptNo = 'RCP-2027-${1000 + Random().nextInt(8999)}';
    final targets = stu.fees
        .where((f) => !f.isPaid && (payAll || feeIds.contains(f.id)))
        .toList();
    final gross =
        targets.fold<int>(0, (s, f) => s + f.amount) + (payAll ? stu.oldBalance : 0);
    final creditApplied = useAdvance ? min(stu.advanceCredit, gross) : 0;
    final paidNet = max(0, gross - creditApplied);

    for (final f in targets) {
      f.isPaid = true;
      f.title = f.title.replaceAll(' Due', ' Fee');
      f.date = '01 Jan 2027';
      f.receiptNo = receiptNo;
      f.paymentMethod = method;
    }

    if (payAll && stu.oldBalance > 0) {
      final oldAmt = stu.oldBalance;
      stu.fees.insert(
        0,
        FeeTransaction(
          id: 'fee-old-${DateTime.now().millisecondsSinceEpoch}',
          title: 'Previous Balance Cleared',
          subtitle: 'Arrears settled',
          amount: oldAmt,
          date: '01 Jan 2027',
          month: 'January 2027',
          category: 'Arrears',
          isPaid: true,
          receiptNo: receiptNo,
          paymentMethod: method,
          breakdown: [FeeLineItem(label: 'Previous Balance', amount: oldAmt)],
        ),
      );
      stu.oldBalance = 0;
    }

    stu.advanceCredit -= creditApplied;

    notices.insert(
      0,
      NoticeItem(
        id: 'n-pay-${DateTime.now().millisecondsSinceEpoch}',
        dateGroup: '01 Jan 2027 · Today',
        category: NoticeCategory.bills,
        badgeLabel: 'Bill Paid',
        badgeTone: 'primary',
        metaRight: '₹$paidNet',
        title: 'Fee Payment Confirmed',
        summary: 'Payment via $method received. Receipt $receiptNo is ready.',
        targetRoute: 'fees',
        unread: false,
      ),
    );

    notifyListeners();
    return receiptNo;
  }

  void addGamePoints({
    required bool isMath,
    required int points,
    required int score,
  }) {
    activeStudent.points += points;
    if (isMath) {
      mathBestScore = max(mathBestScore, score);
    } else {
      memoryBestScore = max(memoryBestScore, score);
    }
    notifyListeners();
  }

  void updatePref(String key, bool value) {
    switch (key) {
      case 'homework':
        homeworkAlerts = value;
        break;
      case 'bus':
        busEtaAlerts = value;
        break;
      case 'fees':
        feeReminders = value;
        break;
      case 'circular':
        circularUpdates = value;
        break;
    }
    notifyListeners();
  }

  void logout() {
    _authStage = AuthStage.welcome;
    _tabIndex = 0;
    notifyListeners();
  }
}
