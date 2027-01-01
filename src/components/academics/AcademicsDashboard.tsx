import {
  Award,
  BookMarked,
  BookOpenText,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FilePenLine,
  GraduationCap,
  TrendingUp,
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import type { AppRoute } from '../../types/campus';

export function AcademicsDashboard() {
  const { activeStudent, navigate } = useCampus();

  const dueHomeworkCount = activeStudent.homework.filter((h) => h.status === 'pending').length;

  const modules: {
    id: AppRoute;
    title: string;
    subtitle: string;
    icon: typeof FilePenLine;
    badge?: string;
  }[] = [
    {
      id: 'homework',
      title: 'Homework',
      subtitle: 'Daily tasks & uploads',
      icon: FilePenLine,
      badge: dueHomeworkCount > 0 ? `${dueHomeworkCount} Due` : 'All Done',
    },
    {
      id: 'topics',
      title: 'Topic Cover',
      subtitle: 'Daily covered topics',
      icon: ClipboardCheck,
    },
    {
      id: 'timetable',
      title: 'Timetable',
      subtitle: 'Weekly class periods',
      icon: Clock,
    },
    {
      id: 'subjects',
      title: 'Subjects',
      subtitle: `${activeStudent.totalSubjectsCount} active subjects`,
      icon: BookMarked,
    },
    {
      id: 'growth',
      title: 'Growth Report',
      subtitle: 'Year-wise progress',
      icon: TrendingUp,
    },
    {
      id: 'results',
      title: 'Exams & Results',
      subtitle: 'Schedules & report cards',
      icon: Award,
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Page Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h1 className="font-headline font-semibold text-2xl text-light-on-surface dark:text-dark-on-surface">
            Academics
          </h1>
          <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {activeStudent.name} · {activeStudent.shortClass}
          </p>
        </div>
        <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary tabular-nums shrink-0">
          {activeStudent.session}
        </span>
      </header>

      {/* Weekly Learning Banner */}
      <section
        aria-label="Weekly learning summary"
        className="relative overflow-hidden p-4 sm:p-5 rounded-2xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-between gap-4 shadow-sm"
      >
        <div
          className="absolute -top-6 -right-4 w-28 h-28 rounded-full bg-white/10 pointer-events-none"
          aria-hidden="true"
        />
        <div className="flex flex-col gap-2 flex-1 min-w-0 z-10">
          <span className="text-xs font-medium opacity-90">This Week&apos;s Progress</span>
          <span className="font-headline font-semibold text-base sm:text-lg tabular-nums">
            {activeStudent.activeSubjectsCount} of {activeStudent.totalSubjectsCount} Subjects Active
          </span>
          <div className="w-full max-w-md h-2 rounded-full bg-white/25 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-all duration-300"
              style={{ width: `${activeStudent.weeklyProgressPct}%` }}
            />
          </div>
        </div>
        <span className="z-10 w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          <GraduationCap className="w-6 h-6" aria-hidden="true" />
        </span>
      </section>

      {/* Academic Modules Grid */}
      <section
        aria-label="Academic modules"
        className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 items-stretch"
      >
        {modules.map((mod) => {
          const Icon = mod.icon;
          const isWarning = mod.id === 'homework' && dueHomeworkCount > 0;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => navigate(mod.id)}
              className="h-full p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-3 text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="w-11 h-11 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                {mod.badge && (
                  <span
                    className={`text-xs font-semibold tabular-nums whitespace-nowrap ${
                      isWarning
                        ? 'text-warning'
                        : 'text-light-on-primary-container dark:text-dark-primary'
                    }`}
                  >
                    {mod.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-0.5">
                <h3 className="font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
                  {mod.title}
                </h3>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {mod.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </section>

      {/* Digital Library Row */}
      <button
        type="button"
        onClick={() => navigate('library')}
        className="w-full p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-center justify-between gap-3 text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-11 h-11 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
            <BookOpenText className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col min-w-0">
            <h3 className="font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
              Digital Library
            </h3>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              E-books and reading guides for {activeStudent.className}
            </p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
}
