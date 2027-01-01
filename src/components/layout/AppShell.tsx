import type { ReactNode } from 'react';
import {
  Bell,
  BookOpen,
  CalendarCheck2,
  Gamepad2,
  GraduationCap,
  Home,
  LogOut,
  TrendingUp,
  User,
  Wallet,
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import type { AppRoute, NavTab } from '../../types/campus';
import { CAMPUS_IMAGES, SCHOOL_INFO } from '../../data/campusData';
import { SafeImage } from '../ui/SafeImage';

function getActiveTab(route: AppRoute): NavTab {
  if (
    route === 'academics' ||
    route === 'results' ||
    route === 'growth' ||
    route === 'homework' ||
    route === 'topics' ||
    route === 'timetable' ||
    route === 'subjects' ||
    route === 'library'
  ) {
    return 'academics';
  }
  if (route === 'games') return 'games';
  if (route === 'profile') return 'profile';
  return 'home';
}

export function AppShell({ children }: { children: ReactNode }) {
  const {
    route,
    navigate,
    activeStudent,
    unreadNoticeCount,
    logout,
    toast,
  } = useCampus();

  const activeTab = getActiveTab(route);

  const primaryItems: { id: NavTab; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'academics', label: 'Academics', icon: BookOpen },
    { id: 'games', label: 'Games', icon: Gamepad2 },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const secondaryItems: { id: AppRoute; label: string; icon: typeof Home; badge?: number }[] = [
    { id: 'notices', label: 'Notices', icon: Bell, badge: unreadNoticeCount },
    { id: 'fees', label: 'Fees & Receipts', icon: Wallet },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck2 },
    { id: 'growth', label: 'Growth Report', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-light-background dark:bg-dark-background text-light-on-surface dark:text-dark-on-surface flex">
      {/* Desktop Left Navigation Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-light-surface dark:bg-dark-surface border-r border-light-outline dark:border-dark-outline px-4 py-5 justify-between">
        <div className="flex flex-col gap-6">
          {/* Brand Header */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-3 px-2 text-left rounded-xl hover:bg-light-background dark:hover:bg-dark-background py-1.5 transition-colors"
          >
            <span className="w-10 h-10 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-headline font-bold text-base text-light-primary dark:text-dark-primary leading-tight">
                KG Campus
              </span>
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {SCHOOL_INFO.vendor}
              </span>
            </div>
          </button>

          {/* Primary Nav */}
          <nav aria-label="Primary navigation" className="flex flex-col gap-1">
            {primaryItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    isActive
                      ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-background dark:hover:bg-dark-background hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" strokeWidth={isActive ? 2.25 : 1.9} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Divider & Quick Links */}
          <div className="pt-4 border-t border-light-outline dark:border-dark-outline flex flex-col gap-1">
            <span className="px-3 pb-1 text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Shortcuts
            </span>
            {secondaryItems.map((item) => {
              const Icon = item.icon;
              const isActive = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-light-surface-variant dark:bg-dark-surface-variant text-light-on-surface dark:text-dark-on-surface'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-background dark:hover:bg-dark-background hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && item.badge > 0 ? (
                    <span className="min-w-5 h-5 px-1.5 rounded-full bg-error text-on-error text-xs font-semibold tabular-nums flex items-center justify-center">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom School & Active Student Summary */}
        <div className="flex flex-col gap-3 pt-4 border-t border-light-outline dark:border-dark-outline">
          <div className="flex items-center gap-2.5 px-2">
            <SafeImage
              src={CAMPUS_IMAGES.schoolCrest}
              alt={SCHOOL_INFO.name}
              fallbackLabel="OP"
              className="w-9 h-9 rounded-full object-cover border border-light-outline dark:border-dark-outline shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                {SCHOOL_INFO.name}
              </span>
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {SCHOOL_INFO.session}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('profile')}
            className="flex items-center gap-2.5 p-2 rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline hover:border-light-primary dark:hover:border-dark-primary transition-colors text-left"
          >
            <SafeImage
              src={activeStudent.avatarUrl}
              alt={activeStudent.name}
              fallbackLabel={activeStudent.name}
              className="w-9 h-9 rounded-full object-cover shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                {activeStudent.name}
              </span>
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {activeStudent.shortClass} · {activeStudent.points} pts
              </span>
            </div>
          </button>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-error hover:bg-error/10 transition-colors"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 lg:pb-10 flex-1">
          <div key={route} className="kg-animate-enter">
            {children}
          </div>
        </main>
      </div>

      {/* Persistent 4-Item Bottom Navigation Bar (Mobile / Tablet) */}
      <nav
        aria-label="Mobile primary navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border-t border-light-outline dark:border-dark-outline px-2 py-1.5 grid grid-cols-4 items-center"
      >
        {primaryItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isActive
                  ? 'text-light-on-primary-container dark:text-dark-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center px-3 py-1 rounded-full transition-colors ${
                  isActive ? 'bg-light-primary-container dark:bg-dark-primary-container' : ''
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.3 : 1.9} aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold leading-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Non-intrusive Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-dark-navy dark:bg-dark-primary text-white dark:text-dark-on-primary text-xs font-semibold shadow-lg whitespace-nowrap max-w-[90vw] truncate"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
