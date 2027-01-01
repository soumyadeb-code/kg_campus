import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { INITIAL_NOTICES, INITIAL_STUDENTS } from '../data/campusData';
import type {
  AppRoute,
  AuthStage,
  FeeTransaction,
  NoticeItem,
  NotificationPrefs,
  StudentProfile,
} from '../types/campus';

const STORAGE_KEY = 'kg_campus_state_v1';

interface PersistedState {
  authStage: AuthStage;
  selectedChildId: string;
  students: StudentProfile[];
  notices: NoticeItem[];
  darkMode: boolean;
  loginSchoolId: string;
  loginPhone: string;
  notifPrefs: NotificationPrefs;
  gameBestScores: {
    mathSprint: number;
    memoryMatch: number;
  };
}

const DEFAULT_PREFS: NotificationPrefs = {
  homeworkAlerts: true,
  busEtaAlerts: true,
  feeReminders: true,
  circularUpdates: true,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        // Always start on splash briefly on first load if not yet authenticated; keep authenticated sessions intact
        authStage: parsed.authStage === 'authenticated' ? 'authenticated' : 'splash',
        selectedChildId: parsed.selectedChildId || 'aarav',
        students: Array.isArray(parsed.students) && parsed.students.length > 0 ? parsed.students : INITIAL_STUDENTS,
        notices: Array.isArray(parsed.notices) && parsed.notices.length > 0 ? parsed.notices : INITIAL_NOTICES,
        darkMode: Boolean(parsed.darkMode),
        loginSchoolId: parsed.loginSchoolId || '24KR007',
        loginPhone: parsed.loginPhone || '+91 98765 43210',
        notifPrefs: { ...DEFAULT_PREFS, ...(parsed.notifPrefs || {}) },
        gameBestScores: {
          mathSprint: parsed.gameBestScores?.mathSprint ?? 120,
          memoryMatch: parsed.gameBestScores?.memoryMatch ?? 80,
        },
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    authStage: 'splash',
    selectedChildId: 'aarav',
    students: INITIAL_STUDENTS,
    notices: INITIAL_NOTICES,
    darkMode: false,
    loginSchoolId: '24KR007',
    loginPhone: '+91 98765 43210',
    notifPrefs: DEFAULT_PREFS,
    gameBestScores: {
      mathSprint: 120,
      memoryMatch: 80,
    },
  };
}

interface CampusContextValue {
  authStage: AuthStage;
  setAuthStage: (stage: AuthStage) => void;
  route: AppRoute;
  previousRoute: AppRoute;
  navigate: (next: AppRoute) => void;
  goBack: () => void;
  students: StudentProfile[];
  activeStudent: StudentProfile;
  selectChild: (id: string) => void;
  notices: NoticeItem[];
  unreadNoticeCount: number;
  markNoticeRead: (id: string) => void;
  markAllNoticesRead: () => void;
  toggleHomeworkStatus: (homeworkId: string) => void;
  payFees: (feeIds: string[] | 'all', method: string, useAdvance: boolean) => { paidAmount: number; receiptNo: string };
  addGamePoints: (game: 'mathSprint' | 'memoryMatch', pointsEarned: number, score: number) => void;
  gameBestScores: { mathSprint: number; memoryMatch: number };
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  notifPrefs: NotificationPrefs;
  setNotifPref: (key: keyof NotificationPrefs, value: boolean) => void;
  loginSchoolId: string;
  loginPhone: string;
  setLoginCredentials: (schoolId: string, phone: string) => void;
  logout: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
  clearToast: () => void;
  computeTotalDue: (student: StudentProfile) => number;
}

const CampusContext = createContext<CampusContextValue | null>(null);

export function CampusProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [route, setRoute] = useState<AppRoute>('home');
  const [previousRoute, setPreviousRoute] = useState<AppRoute>('home');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.darkMode]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  const clearToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const setAuthStage = useCallback((stage: AuthStage) => {
    setState((prev) => ({ ...prev, authStage: stage }));
    if (stage === 'authenticated') {
      setRoute('home');
      setPreviousRoute('home');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigate = useCallback(
    (next: AppRoute) => {
      setPreviousRoute(route);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [route]
  );

  const goBack = useCallback(() => {
    const fallbackByRoute: Partial<Record<AppRoute, AppRoute>> = {
      fees: 'home',
      notices: 'home',
      attendance: 'home',
      results: 'academics',
      growth: 'results',
      homework: 'academics',
      topics: 'academics',
      timetable: 'academics',
      subjects: 'academics',
      library: 'academics',
    };
    const fallback = fallbackByRoute[route] ?? previousRoute ?? 'home';
    setRoute(fallback === route ? 'home' : fallback);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [previousRoute, route]);

  const activeStudent = useMemo(
    () => state.students.find((s) => s.id === state.selectedChildId) ?? state.students[0],
    [state.selectedChildId, state.students]
  );

  const selectChild = useCallback(
    (id: string) => {
      const target = state.students.find((s) => s.id === id);
      if (!target) return;
      setState((prev) => ({ ...prev, selectedChildId: id }));
      showToast(`Switched to ${target.name} (${target.shortClass})`);
    },
    [showToast, state.students]
  );

  const unreadNoticeCount = useMemo(
    () => state.notices.filter((n) => n.unread).length,
    [state.notices]
  );

  const markNoticeRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    }));
  }, []);

  const markAllNoticesRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.map((n) => ({ ...n, unread: false })),
    }));
    showToast('All notices marked as read');
  }, [showToast]);

  const toggleHomeworkStatus = useCallback(
    (homeworkId: string) => {
      let nowSubmitted = false;
      setState((prev) => ({
        ...prev,
        students: prev.students.map((stu) => {
          if (stu.id !== prev.selectedChildId) return stu;
          return {
            ...stu,
            homework: stu.homework.map((hw) => {
              if (hw.id !== homeworkId) return hw;
              const nextStatus = hw.status === 'pending' ? 'submitted' : 'pending';
              nowSubmitted = nextStatus === 'submitted';
              return { ...hw, status: nextStatus };
            }),
          };
        }),
      }));
      showToast(nowSubmitted ? 'Homework marked as submitted' : 'Homework moved back to pending');
    },
    [showToast]
  );

  const computeTotalDue = useCallback((student: StudentProfile) => {
    const unpaidSum = student.fees
      .filter((f) => f.status === 'due')
      .reduce((acc, f) => acc + f.amount, 0);
    return student.oldBalance + unpaidSum;
  }, []);

  const payFees = useCallback(
    (feeIds: string[] | 'all', method: string, useAdvance: boolean) => {
      const receiptNo = `RCP-2027-${Math.floor(1000 + Math.random() * 8999)}`;
      let computedPaid = 0;

      setState((prev) => {
        const updatedStudents = prev.students.map((stu) => {
          if (stu.id !== prev.selectedChildId) return stu;
          const unpaidFees = stu.fees.filter((f) => f.status === 'due');
          const targetFees =
            feeIds === 'all' ? unpaidFees : unpaidFees.filter((f) => feeIds.includes(f.id));
          const feesTotal = targetFees.reduce((sum, f) => sum + f.amount, 0);
          const includesOld = feeIds === 'all';
          const grossTotal = feesTotal + (includesOld ? stu.oldBalance : 0);
          const creditApplied = useAdvance ? Math.min(stu.advanceCredit, grossTotal) : 0;
          computedPaid = Math.max(0, grossTotal - creditApplied);

          const updatedFees: FeeTransaction[] = stu.fees.map((f) => {
            if (targetFees.some((tf) => tf.id === f.id)) {
              return {
                ...f,
                title: f.title.replace(' Due', ' Fee'),
                status: 'paid',
                date: '01 Jan 2027',
                receiptNo,
                paymentMethod: method,
              };
            }
            return f;
          });

          if (includesOld && stu.oldBalance > 0) {
            updatedFees.unshift({
              id: `fee-old-${Date.now()}`,
              title: 'Previous Balance Cleared',
              subtitle: 'Arrears settled',
              amount: stu.oldBalance,
              date: '01 Jan 2027',
              month: 'January 2027',
              category: 'Arrears',
              status: 'paid',
              receiptNo,
              paymentMethod: method,
              breakdown: [{ label: 'Previous Balance', amount: stu.oldBalance }],
            });
          }

          return {
            ...stu,
            oldBalance: includesOld ? 0 : stu.oldBalance,
            advanceCredit: stu.advanceCredit - creditApplied,
            fees: updatedFees,
          };
        });

        const newNotice: NoticeItem = {
          id: `n-pay-${Date.now()}`,
          dateGroup: '01 Jan 2027 · Today',
          dateGroupTag: 'Updated',
          category: 'bills',
          badgeLabel: 'Bill Paid',
          badgeTone: 'primary',
          metaRight: `₹${computedPaid.toLocaleString('en-IN')}`,
          title: 'Fee Payment Confirmed',
          summary: `Payment via ${method} received. Receipt ${receiptNo} is ready to download.`,
          amountText: `₹${computedPaid.toLocaleString('en-IN')}`,
          unread: false,
          targetRoute: 'fees',
        };

        return {
          ...prev,
          students: updatedStudents,
          notices: [newNotice, ...prev.notices],
        };
      });

      showToast(`Payment successful · Receipt ${receiptNo}`);
      return { paidAmount: computedPaid, receiptNo };
    },
    [showToast]
  );

  const addGamePoints = useCallback(
    (game: 'mathSprint' | 'memoryMatch', pointsEarned: number, score: number) => {
      setState((prev) => ({
        ...prev,
        students: prev.students.map((stu) =>
          stu.id === prev.selectedChildId
            ? { ...stu, points: stu.points + pointsEarned }
            : stu
        ),
        gameBestScores: {
          ...prev.gameBestScores,
          [game]: Math.max(prev.gameBestScores[game], score),
        },
      }));
      if (pointsEarned > 0) {
        showToast(`+${pointsEarned} Brain Gym points earned`);
      }
    },
    [showToast]
  );

  const setDarkMode = useCallback((value: boolean) => {
    setState((prev) => ({ ...prev, darkMode: value }));
  }, []);

  const setNotifPref = useCallback((key: keyof NotificationPrefs, value: boolean) => {
    setState((prev) => ({
      ...prev,
      notifPrefs: { ...prev.notifPrefs, [key]: value },
    }));
  }, []);

  const setLoginCredentials = useCallback((schoolId: string, phone: string) => {
    setState((prev) => ({ ...prev, loginSchoolId: schoolId, loginPhone: phone }));
  }, []);

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, authStage: 'welcome' }));
    setRoute('home');
    setPreviousRoute('home');
    showToast('Signed out safely');
  }, [showToast]);

  const value = useMemo<CampusContextValue>(
    () => ({
      authStage: state.authStage,
      setAuthStage,
      route,
      previousRoute,
      navigate,
      goBack,
      students: state.students,
      activeStudent,
      selectChild,
      notices: state.notices,
      unreadNoticeCount,
      markNoticeRead,
      markAllNoticesRead,
      toggleHomeworkStatus,
      payFees,
      addGamePoints,
      gameBestScores: state.gameBestScores,
      darkMode: state.darkMode,
      setDarkMode,
      notifPrefs: state.notifPrefs,
      setNotifPref,
      loginSchoolId: state.loginSchoolId,
      loginPhone: state.loginPhone,
      setLoginCredentials,
      logout,
      toast,
      showToast,
      clearToast,
      computeTotalDue,
    }),
    [
      state.authStage,
      state.students,
      state.notices,
      state.gameBestScores,
      state.darkMode,
      state.notifPrefs,
      state.loginSchoolId,
      state.loginPhone,
      setAuthStage,
      route,
      previousRoute,
      navigate,
      goBack,
      activeStudent,
      selectChild,
      unreadNoticeCount,
      markNoticeRead,
      markAllNoticesRead,
      toggleHomeworkStatus,
      payFees,
      addGamePoints,
      setDarkMode,
      setNotifPref,
      setLoginCredentials,
      logout,
      toast,
      showToast,
      clearToast,
      computeTotalDue,
    ]
  );

  return <CampusContext.Provider value={value}>{children}</CampusContext.Provider>;
}

export function useCampus() {
  const ctx = useContext(CampusContext);
  if (!ctx) {
    throw new Error('useCampus must be used inside CampusProvider');
  }
  return ctx;
}
