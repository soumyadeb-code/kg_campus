import { useState } from 'react';
import { ArrowLeft, CalendarCheck2 } from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import type { AttendanceRecord } from '../../types/campus';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function AttendanceView() {
  const { activeStudent, goBack } = useCampus();
  const [selectedDay, setSelectedDay] = useState<AttendanceRecord>(
    activeStudent.attendanceCalendar[0]
  );

  // January 2027 starts on Friday (index 5)
  const leadingBlanks = 5;

  return (
    <div className="flex flex-col gap-5">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant shrink-0"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex flex-col min-w-0">
            <h1 className="font-headline font-semibold text-2xl text-light-on-surface dark:text-dark-on-surface truncate">
              Attendance
            </h1>
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeStudent.name} · January 2027
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-on-primary-container dark:text-dark-primary tabular-nums">
          <CalendarCheck2 className="w-4 h-4" aria-hidden="true" />
          {activeStudent.attendanceRate}%
        </span>
      </header>

      {/* Summary Row */}
      <section className="grid grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-light-primary-container dark:bg-dark-primary-container flex flex-col gap-0.5">
          <span className="text-xs text-light-on-primary-container dark:text-dark-on-primary-container">
            Today
          </span>
          <span className="font-headline font-bold text-lg text-light-on-primary-container dark:text-dark-on-primary-container">
            {activeStudent.attendanceStatus}
          </span>
          <span className="text-[11px] text-light-on-primary-container dark:text-dark-on-primary-container tabular-nums">
            {activeStudent.attendanceTime}
          </span>
        </div>
        <div className="p-3.5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-0.5">
          <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Session Rate
          </span>
          <span className="font-headline font-bold text-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {activeStudent.attendanceRate}%
          </span>
          <span className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            On track
          </span>
        </div>
        <div className="p-3.5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-0.5">
          <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Holidays
          </span>
          <span className="font-headline font-bold text-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            2
          </span>
          <span className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            This month
          </span>
        </div>
      </section>

      {/* Calendar */}
      <section className="p-4 sm:p-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
            January 2027
          </h2>
          <div className="flex items-center gap-3 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Present</span>
            <span aria-hidden="true">·</span>
            <span>Leave</span>
            <span aria-hidden="true">·</span>
            <span>Holiday</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center">
          {WEEKDAYS.map((wd) => (
            <div
              key={wd}
              className="text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant pb-1"
            >
              {wd}
            </div>
          ))}
          {Array.from({ length: leadingBlanks }).map((_, i) => (
            <div key={`blank-${i}`} />
          ))}
          {activeStudent.attendanceCalendar.map((rec) => {
            const isSelected = selectedDay.dayNum === rec.dayNum;
            const style =
              rec.status === 'present'
                ? 'bg-light-primary dark:bg-dark-primary text-white dark:text-dark-on-primary'
                : rec.status === 'absent'
                ? 'bg-warning/25 text-warning font-bold'
                : rec.status === 'holiday'
                ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-primary'
                : rec.status === 'weekend'
                ? 'bg-light-background dark:bg-dark-background text-light-on-surface-variant/60'
                : 'bg-light-background dark:bg-dark-background text-light-on-surface dark:text-dark-on-surface';

            return (
              <button
                key={rec.dayNum}
                type="button"
                onClick={() => setSelectedDay(rec)}
                className={`aspect-square rounded-lg text-xs font-semibold tabular-nums flex items-center justify-center transition-all ${style} ${
                  isSelected ? 'ring-2 ring-dark-navy dark:ring-white ring-offset-1' : ''
                }`}
              >
                {rec.dayNum}
              </button>
            );
          })}
        </div>

        <div className="p-3.5 rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {selectedDay.date}
            </span>
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {selectedDay.note || (selectedDay.status === 'upcoming' ? 'Scheduled school day' : 'Regular day')}
            </span>
          </div>
          <span className="text-xs font-semibold capitalize text-light-on-primary-container dark:text-dark-primary">
            {selectedDay.checkIn ? `In ${selectedDay.checkIn}` : selectedDay.status}
          </span>
        </div>
      </section>
    </div>
  );
}
