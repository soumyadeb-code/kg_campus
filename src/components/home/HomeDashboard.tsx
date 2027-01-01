import { useState } from 'react';
import {
  Bell,
  Bus,
  CalendarCheck2,
  CalendarDays,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Gamepad2,
  Megaphone,
  MessageCircle,
  Phone,
  Share2,
  Sparkles,
  Trophy,
  User,
  Wallet,
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import { SafeImage } from '../ui/SafeImage';
import { ModalShell } from '../ui/ModalShell';
import { SubjectIcon } from '../ui/SubjectIcon';

export function HomeDashboard() {
  const {
    activeStudent,
    students,
    selectChild,
    unreadNoticeCount,
    navigate,
    computeTotalDue,
    showToast,
  } = useCampus();

  const [childModalOpen, setChildModalOpen] = useState(false);
  const [driverModalOpen, setDriverModalOpen] = useState(false);
  const [showFullRoute, setShowFullRoute] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const totalDue = computeTotalDue(activeStudent);

  const handleShare = async (platform: string) => {
    const text = `${activeStudent.name} is Position #${activeStudent.position} in ${activeStudent.shortClass} with ${activeStudent.points} pts at ${activeStudent.schoolName}!`;
    if (platform === 'Copy Link') {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // Clipboard unavailable in some sandboxed contexts
      }
      setShareFeedback('Achievement poster link copied!');
      showToast('Poster summary copied');
    } else {
      setShareFeedback(`Ready to share poster on ${platform}!`);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Dashboard Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate('profile')}
            className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            aria-label={`View ${activeStudent.name}'s profile`}
          >
            <SafeImage
              src={activeStudent.avatarUrl}
              alt={activeStudent.name}
              fallbackLabel={activeStudent.name}
              className="w-12 h-12 rounded-full object-cover border border-light-outline dark:border-dark-outline"
            />
          </button>
          <div className="flex flex-col min-w-0">
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Good Morning, Parent
            </span>
            <button
              type="button"
              onClick={() => setChildModalOpen(true)}
              className="inline-flex items-center gap-1 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md"
              aria-label="Switch student profile"
            >
              <h1 className="font-headline font-semibold text-lg text-light-on-surface dark:text-dark-on-surface truncate">
                {activeStudent.name}
              </h1>
              <ChevronDown
                className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant group-hover:text-light-primary transition-colors shrink-0"
                aria-hidden="true"
              />
            </button>
            <span className="text-xs font-medium text-light-on-primary-container dark:text-dark-primary truncate">
              {activeStudent.shortClass} · {activeStudent.schoolName}
            </span>
          </div>
        </div>

        {/* Notification Icon with Numeric Badge */}
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => navigate('notices')}
            aria-label={
              unreadNoticeCount > 0
                ? `${unreadNoticeCount} unread notifications`
                : 'Notifications'
            }
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Bell className="w-5 h-5" aria-hidden="true" />
          </button>
          {unreadNoticeCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-error text-on-error text-xs font-semibold tabular-nums border-2 border-light-background dark:border-dark-background pointer-events-none"
            >
              {unreadNoticeCount}
            </span>
          )}
        </div>
      </header>

      {/* Main Content Grid (stacks cleanly on mobile, balanced 2-column on desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Today's School & Transport Schedule (Compact) */}
          <button
            type="button"
            onClick={() => {
              setShowFullRoute(false);
              setDriverModalOpen(true);
            }}
            className="w-full p-3.5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-center justify-between gap-3 text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface tabular-nums truncate">
                  {activeStudent.transport.schoolHours}
                </span>
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
                  Pickup {activeStudent.transport.pickupTime} · Drop {activeStudent.transport.dropTime}
                </span>
              </div>
            </div>
            <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-on-primary-container bg-light-primary-container dark:bg-dark-primary-container px-2.5 py-1 rounded-full shrink-0">
              {activeStudent.transport.mode}
            </span>
          </button>

          {/* Class Position, Points & Share Hero Card */}
          <section
            aria-label="Class rank and points"
            className="relative overflow-hidden p-4 sm:p-5 rounded-2xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-between gap-3 shadow-sm"
          >
            <div
              className="absolute -top-8 -right-6 w-28 h-28 rounded-full bg-white/10 pointer-events-none"
              aria-hidden="true"
            />
            <Sparkles
              className="absolute bottom-2 right-24 w-4 h-4 text-white/30 pointer-events-none"
              aria-hidden="true"
            />
            <div className="flex items-center gap-3 min-w-0 z-10">
              <span className="w-12 h-12 rounded-full bg-white/20 dark:bg-dark-on-primary/15 flex items-center justify-center shrink-0">
                <Trophy className="w-6 h-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-headline font-semibold text-lg tabular-nums whitespace-nowrap">
                    Position #{activeStudent.position}
                  </span>
                  <span className="text-xs font-semibold text-light-on-primary-container bg-white dark:bg-dark-surface dark:text-dark-primary px-2.5 py-0.5 rounded-full tabular-nums whitespace-nowrap">
                    {activeStudent.points} pts
                  </span>
                </div>
                <span className="text-xs opacity-95 truncate">
                  {activeStudent.shortClass} · {activeStudent.achieverLabel}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setShareFeedback(null);
                setShareModalOpen(true);
              }}
              className="z-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white dark:bg-dark-surface text-light-on-primary-container dark:text-dark-primary text-xs font-semibold shrink-0 hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Share</span>
            </button>
          </section>

          {/* Daily Overview (2-Column Row) */}
          <section aria-label="Daily overview" className="grid grid-cols-2 gap-3 items-stretch">
            <button
              type="button"
              onClick={() => navigate('attendance')}
              className="h-full p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-3 text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <div className="flex items-center justify-between gap-1 w-full">
                <span className="w-9 h-9 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                  <CalendarCheck2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-on-primary-container">
                  {activeStudent.attendanceStatus}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Attendance
                </span>
                <span className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {activeStudent.attendanceTime}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('fees')}
              className="h-full p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-3 text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <div className="flex items-center justify-between gap-1 w-full">
                <span className="w-9 h-9 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                  <Wallet className="w-5 h-5" aria-hidden="true" />
                </span>
                <span
                  className={`text-xs font-semibold ${
                    totalDue > 0
                      ? 'text-warning'
                      : 'text-light-on-primary-container dark:text-dark-primary'
                  }`}
                >
                  {totalDue > 0 ? 'Due Soon' : 'Paid'}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Pending Fees
                </span>
                <span className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  ₹{totalDue.toLocaleString('en-IN')}
                </span>
              </div>
            </button>
          </section>

          {/* Quick Access */}
          <section aria-label="Quick access" className="flex flex-col gap-3">
            <h2 className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
              Quick Access
            </h2>
            <div className="grid grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={() => navigate('attendance')}
                className="py-3.5 px-1.5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col items-center gap-2 text-center hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                <span className="w-11 h-11 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <CalendarDays className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-light-on-surface dark:text-dark-on-surface truncate max-w-full">
                  Attendance
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('fees')}
                className="py-3.5 px-1.5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col items-center gap-2 text-center hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                <span className="w-11 h-11 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <Wallet className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-light-on-surface dark:text-dark-on-surface truncate max-w-full">
                  Fees
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowFullRoute(false);
                  setDriverModalOpen(true);
                }}
                className="py-3.5 px-1.5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col items-center gap-2 text-center hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                <span className="w-11 h-11 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <Bus className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-light-on-surface dark:text-dark-on-surface truncate max-w-full">
                  Transport
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('games')}
                className="py-3.5 px-1.5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col items-center gap-2 text-center hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                <span className="w-11 h-11 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <Gamepad2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-light-on-surface dark:text-dark-on-surface truncate max-w-full">
                  Games
                </span>
              </button>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Today's Classes */}
          <section
            aria-label="Today's classes routine"
            className="p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
                Today&apos;s Classes
              </h2>
              <button
                type="button"
                onClick={() => navigate('timetable')}
                className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary hover:underline whitespace-nowrap shrink-0"
              >
                Full Routine
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              {activeStudent.todayClasses.map((period) => (
                <div
                  key={period.id}
                  className={`p-3 rounded-xl flex items-center justify-between gap-2.5 ${
                    period.active
                      ? 'bg-light-primary-container dark:bg-dark-primary-container'
                      : 'bg-light-background dark:bg-dark-background'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        period.active
                          ? 'bg-light-surface dark:bg-dark-surface text-light-primary dark:text-dark-primary'
                          : 'bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary'
                      }`}
                    >
                      <SubjectIcon icon={period.icon} className="w-4 h-4" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                        {period.subject}
                      </span>
                      <span
                        className={`text-xs truncate ${
                          period.active
                            ? 'text-light-on-primary-container dark:text-dark-on-primary-container'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {period.teacher}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-semibold tabular-nums shrink-0 ${
                      period.active
                        ? 'text-light-on-primary-container dark:text-dark-on-primary-container'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {period.time}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Latest Updates */}
          <section aria-label="Latest updates" className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
                Latest Updates
              </h2>
              <button
                type="button"
                onClick={() => navigate('notices')}
                className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary hover:underline"
              >
                View all
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate('notices')}
              className="w-full p-3.5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-center justify-between gap-3 text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                  <Megaphone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <h3 className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                    Annual Sports Day Registration
                  </h3>
                  <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    Event · 24 Jan 2027
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" aria-hidden="true" />
            </button>
          </section>
        </div>
      </div>

      {/* Child Switcher Modal */}
      <ModalShell
        open={childModalOpen}
        onClose={() => setChildModalOpen(false)}
        title="Switch Child"
        subtitle={activeStudent.schoolName}
        icon={<User className="w-5 h-5" />}
      >
        <div className="flex flex-col gap-2.5">
          {students.map((stu) => {
            const isSelected = stu.id === activeStudent.id;
            return (
              <button
                key={stu.id}
                type="button"
                onClick={() => {
                  selectChild(stu.id);
                  setChildModalOpen(false);
                }}
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors ${
                  isSelected
                    ? 'bg-light-primary-container dark:bg-dark-primary-container border-light-primary dark:border-dark-primary'
                    : 'bg-light-background dark:bg-dark-background border-light-outline dark:border-dark-outline hover:border-light-primary'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <SafeImage
                    src={stu.avatarUrl}
                    alt={stu.name}
                    fallbackLabel={stu.name}
                    className="w-11 h-11 rounded-full object-cover shrink-0"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                      {stu.name}
                    </span>
                    <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {stu.shortClass} · Roll {stu.rollNo} · {stu.points} pts
                    </span>
                  </div>
                </div>
                {isSelected && (
                  <span className="w-6 h-6 rounded-full bg-light-primary dark:bg-dark-primary text-white dark:text-dark-on-primary flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </ModalShell>

      {/* Transport Details Popup Modal */}
      <ModalShell
        open={driverModalOpen}
        onClose={() => setDriverModalOpen(false)}
        title="Transport Details"
        subtitle={activeStudent.transport.busRoute}
        icon={<Bus className="w-5 h-5" />}
      >
        <div className="flex flex-col gap-3.5">
          {/* Driver Contact Card */}
          <div className="p-3.5 rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-11 h-11 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                <User className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                  {activeStudent.transport.driverName}
                </span>
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {activeStudent.transport.driverPhone}
                </span>
              </div>
            </div>
            <a
              href={`tel:${activeStudent.transport.driverPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-xs font-semibold shrink-0 hover:opacity-90 transition-opacity"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Call</span>
            </a>
          </div>

          {/* Route Map */}
          <div className="p-3 rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                Live Route View
              </span>
              <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary tabular-nums">
                {activeStudent.transport.etaMinutes} min away
              </span>
            </div>

            <div className="relative w-full h-36 rounded-lg overflow-hidden border border-light-outline dark:border-dark-outline bg-light-background">
              <svg
                viewBox="0 0 320 144"
                className="w-full h-full block"
                role="img"
                aria-label="Live bus route map"
              >
                <rect width="320" height="144" fill="#F1F3F4" />
                <rect x="16" y="12" width="68" height="36" rx="6" fill="#CEEAD6" />
                <rect x="224" y="82" width="78" height="44" rx="6" fill="#CEEAD6" />
                <path d="M232 14 Q 268 8, 300 22 Q 306 42, 276 46 Q 244 44, 232 14 Z" fill="#D2E3FC" />
                <path d="M0 40 H320 M0 96 H320 M96 0 V144 M210 0 V144" stroke="#FFFFFF" strokeWidth="4.5" />
                <path d="M0 84 L320 54" stroke="#FDE293" strokeWidth="7" strokeLinecap="round" />
                <path d="M0 84 L320 54" stroke="#FEF7E0" strokeWidth="4.5" strokeLinecap="round" />
                <text x="18" y="34" fill="#475569" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
                  Indiranagar Park
                </text>
                <text
                  x="196"
                  y="66"
                  fill="#475569"
                  fontSize="7"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="600"
                  transform="rotate(-5 196 66)"
                >
                  100 Feet Rd
                </text>
                <path
                  d="M28 108 Q 92 104, 134 72 T 218 52 T 288 32"
                  fill="none"
                  stroke="#1A73E8"
                  strokeWidth="4.5"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                  opacity="0.45"
                />
                <path
                  d="M28 108 Q 92 104, 134 72"
                  fill="none"
                  stroke="#00875A"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx="28" cy="108" r="5" fill="#FFFFFF" stroke="#00875A" strokeWidth="2.5" />
                <circle cx="218" cy="52" r="5" fill="#FFFFFF" stroke="#1A73E8" strokeWidth="2" />
                <circle cx="288" cy="32" r="6.5" fill="#10192C" />
                <circle cx="134" cy="72" r="12" fill="#00A86B" opacity="0.22" />
                <circle cx="134" cy="72" r="7.5" fill="#00875A" stroke="#FFFFFF" strokeWidth="2" />
              </svg>

              <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1.5 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-center justify-between gap-2 shadow-sm">
                <span className="text-xs text-light-on-surface dark:text-dark-on-surface truncate">
                  {activeStudent.transport.distanceLabel}
                </span>
                <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary tabular-nums shrink-0">
                  ETA {activeStudent.transport.pickupTime}
                </span>
              </div>
            </div>
          </div>

          {/* Expandable Full Route & Stops */}
          {showFullRoute && (
            <div className="rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline divide-y divide-light-outline dark:divide-dark-outline">
              {activeStudent.transport.stops.map((stop, idx) => (
                <div key={stop.id} className="p-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums ${
                        stop.status === 'next'
                          ? 'bg-light-primary dark:bg-dark-primary text-white dark:text-dark-on-primary'
                          : stop.status === 'passed'
                          ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                          : 'bg-light-surface-variant dark:bg-dark-surface-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                        {stop.name}
                      </span>
                      <span className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {stop.distance}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-light-on-surface dark:text-dark-on-surface tabular-nums shrink-0">
                    {stop.eta}
                  </span>
                </div>
              ))}
              <div className="px-3 py-2 flex items-center justify-between text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span>Vehicle No.</span>
                <span className="font-mono font-medium text-light-on-surface dark:text-dark-on-surface">
                  {activeStudent.transport.vehicleNumber}
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowFullRoute((v) => !v)}
            className="w-full py-2.5 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            {showFullRoute ? 'Hide Route Stops' : 'View Full Route & Stops'}
          </button>
        </div>
      </ModalShell>

      {/* Achievement Poster Modal */}
      <ModalShell
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        title="Achievement Poster"
        subtitle={`${activeStudent.name} · ${activeStudent.shortClass}`}
        icon={<Trophy className="w-5 h-5" />}
      >
        <div className="flex flex-col gap-4">
          <div className="p-5 rounded-2xl bg-light-primary-container dark:bg-dark-primary-container border border-light-primary/30 dark:border-dark-primary/30 flex flex-col items-center text-center gap-3">
            <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-on-primary-container">
              {activeStudent.schoolName} · KG Campus
            </span>

            <SafeImage
              src={activeStudent.avatarUrl}
              alt={activeStudent.name}
              fallbackLabel={activeStudent.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-light-primary dark:border-dark-primary"
            />

            <div className="flex flex-col gap-0.5">
              <h3 className="font-headline font-semibold text-lg text-light-on-surface dark:text-dark-on-surface">
                {activeStudent.name}
              </h3>
              <span className="text-xs font-medium text-light-on-primary-container dark:text-dark-on-primary-container">
                {activeStudent.shortClass} · {activeStudent.achieverLabel}
              </span>
            </div>

            <div className="w-full grid grid-cols-3 gap-2 pt-1">
              <div className="p-2.5 rounded-xl bg-light-surface dark:bg-dark-surface flex flex-col gap-0.5">
                <span className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  #{activeStudent.position}
                </span>
                <span className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Class Rank
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-light-surface dark:bg-dark-surface flex flex-col gap-0.5">
                <span className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {activeStudent.points}
                </span>
                <span className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Points
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-light-surface dark:bg-dark-surface flex flex-col gap-0.5">
                <span className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {activeStudent.badges}
                </span>
                <span className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Badges
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant text-center">
              Share achievement poster on
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleShare('WhatsApp')}
                className="py-2.5 px-2 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={() => handleShare('Instagram')}
                className="py-2.5 px-2 rounded-xl bg-light-surface dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-xs font-semibold flex items-center justify-center gap-1.5 hover:border-light-primary transition-colors"
              >
                <Camera className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                <span>Instagram</span>
              </button>
              <button
                type="button"
                onClick={() => handleShare('Copy Link')}
                className="py-2.5 px-2 rounded-xl bg-light-surface dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-xs font-semibold flex items-center justify-center gap-1.5 hover:border-light-primary transition-colors"
              >
                <Copy className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                <span>Copy</span>
              </button>
            </div>
            {shareFeedback && (
              <p
                role="status"
                className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary text-center pt-1"
              >
                {shareFeedback}
              </p>
            )}
          </div>
        </div>
      </ModalShell>
    </div>
  );
}
