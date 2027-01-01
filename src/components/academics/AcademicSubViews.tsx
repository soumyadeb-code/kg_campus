import { useState } from 'react';
import {
  ArrowLeft,
  BookOpenText,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import { LIBRARY_BOOKS } from '../../data/campusData';
import type { LibraryBook } from '../../types/campus';
import { SubjectIcon } from '../ui/SubjectIcon';
import { ModalShell } from '../ui/ModalShell';

function SubHeader({ title, subtitle, onBack }: { title: string; subtitle: string; onBack: () => void }) {
  return (
    <header className="flex items-center gap-3">
      <button
        type="button"
        onClick={onBack}
        aria-label="Go back"
        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant transition-colors shrink-0"
      >
        <ArrowLeft className="w-5 h-5" aria-hidden="true" />
      </button>
      <div className="flex flex-col min-w-0">
        <h1 className="font-headline font-semibold text-xl sm:text-2xl text-light-on-surface dark:text-dark-on-surface truncate">
          {title}
        </h1>
        <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
          {subtitle}
        </span>
      </div>
    </header>
  );
}

export function HomeworkView() {
  const { activeStudent, toggleHomeworkStatus, goBack } = useCampus();
  const [filter, setFilter] = useState<'all' | 'pending' | 'submitted'>('all');

  const items = activeStudent.homework.filter((hw) =>
    filter === 'all' ? true : hw.status === filter
  );

  return (
    <div className="flex flex-col gap-5">
      <SubHeader
        title="Homework"
        subtitle={`${activeStudent.name} · ${activeStudent.shortClass}`}
        onBack={goBack}
      />

      <div className="flex items-center gap-2">
        {(['all', 'pending', 'submitted'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-full text-xs font-semibold capitalize transition-colors ${
              filter === tab
                ? 'bg-light-primary dark:bg-dark-primary text-white dark:text-dark-on-primary'
                : 'bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {items.map((hw) => {
          const isDone = hw.status === 'submitted';
          return (
            <article
              key={hw.id}
              className="p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-3"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-light-on-primary-container dark:text-dark-primary">
                    {hw.subject}
                  </span>
                  <span
                    className={`font-semibold tabular-nums ${
                      isDone ? 'text-success' : 'text-warning'
                    }`}
                  >
                    {isDone ? 'Submitted' : `Due ${hw.dueDate}`}
                  </span>
                </div>
                <h2 className="font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
                  {hw.title}
                </h2>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                  {hw.description}
                </p>
                {hw.attachmentName && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    {hw.attachmentName}
                  </span>
                )}
              </div>

              <div className="pt-3 border-t border-light-outline dark:border-dark-outline flex items-center justify-between gap-2">
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {hw.teacher}
                </span>
                <button
                  type="button"
                  onClick={() => toggleHomeworkStatus(hw.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    isDone
                      ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                      : 'bg-light-primary dark:bg-dark-primary text-white dark:text-dark-on-primary hover:opacity-90'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Circle className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{isDone ? 'Done' : 'Mark Submitted'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function TopicsView() {
  const { activeStudent, goBack } = useCampus();

  return (
    <div className="flex flex-col gap-5">
      <SubHeader
        title="Topic Cover"
        subtitle={`Covered on 01 Jan 2027 · ${activeStudent.shortClass}`}
        onBack={goBack}
      />

      <div className="flex flex-col gap-3">
        {activeStudent.coveredTopics.map((topic) => (
          <article
            key={topic.id}
            className="p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-light-on-primary-container dark:text-dark-primary">
                {topic.subject} · {topic.chapter}
              </span>
              <span className="inline-flex items-center gap-1 text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {topic.time}
              </span>
            </div>
            <h2 className="font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
              {topic.topic}
            </h2>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              {topic.summary}
            </p>
            <span className="text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant pt-1">
              {topic.teacher}
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}

export function TimetableView() {
  const { activeStudent, goBack } = useCampus();
  const [dayIdx, setDayIdx] = useState(0);
  const routine = activeStudent.timetable[dayIdx] ?? activeStudent.timetable[0];

  return (
    <div className="flex flex-col gap-5">
      <SubHeader
        title="Timetable"
        subtitle={`Weekly routine · ${activeStudent.shortClass}`}
        onBack={goBack}
      />

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {activeStudent.timetable.map((d, idx) => (
          <button
            key={d.day}
            type="button"
            onClick={() => setDayIdx(idx)}
            className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 transition-colors ${
              dayIdx === idx
                ? 'bg-light-primary dark:bg-dark-primary text-white dark:text-dark-on-primary'
                : 'bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {d.day}
          </button>
        ))}
      </div>

      <section className="rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline divide-y divide-light-outline dark:divide-dark-outline overflow-hidden">
        {routine.periods.map((period) => (
          <div
            key={period.id}
            className={`p-4 flex items-center justify-between gap-3 ${
              period.active ? 'bg-light-primary-container/60 dark:bg-dark-primary-container/50' : ''
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                <SubjectIcon icon={period.icon} className="w-5 h-5" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                  {period.subject}
                </span>
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {period.teacher} · {period.room}
                </span>
              </div>
            </div>
            <div className="text-right shrink-0 tabular-nums">
              <div className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {period.time}
              </div>
              <div className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {period.endTime}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export function SubjectsView() {
  const { activeStudent, goBack } = useCampus();

  return (
    <div className="flex flex-col gap-5">
      <SubHeader
        title="Subjects"
        subtitle={`${activeStudent.subjects.length} active subjects · ${activeStudent.shortClass}`}
        onBack={goBack}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {activeStudent.subjects.map((sub) => (
          <article
            key={sub.id}
            className="p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                  <SubjectIcon icon={sub.icon} className="w-5 h-5" />
                </span>
                <div className="flex flex-col min-w-0">
                  <h2 className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                    {sub.name}
                  </h2>
                  <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    {sub.teacher} · {sub.code}
                  </span>
                </div>
              </div>
              <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary tabular-nums shrink-0">
                {sub.progress}%
              </span>
            </div>

            <div className="w-full h-1.5 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant overflow-hidden">
              <div
                className="h-full rounded-full bg-light-primary dark:bg-dark-primary"
                style={{ width: `${sub.progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span>Next: {sub.nextTopic}</span>
              <span className="tabular-nums">{sub.weeklyClasses} / wk</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function LibraryView() {
  const { activeStudent, goBack, showToast } = useCampus();
  const [selectedBook, setSelectedBook] = useState<LibraryBook | null>(null);

  return (
    <div className="flex flex-col gap-5">
      <SubHeader
        title="Digital Library"
        subtitle={`E-books & reading guides · ${activeStudent.className}`}
        onBack={goBack}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {LIBRARY_BOOKS.map((book) => (
          <button
            key={book.id}
            type="button"
            onClick={() => setSelectedBook(book)}
            className="p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-start gap-3.5 text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors"
          >
            <span className="w-11 h-14 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
              <BookOpenText className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary">
                {book.subject} · {book.level}
              </span>
              <h2 className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                {book.title}
              </h2>
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {book.author} · {book.pages} pages
              </span>
            </div>
          </button>
        ))}
      </div>

      <ModalShell
        open={Boolean(selectedBook)}
        onClose={() => setSelectedBook(null)}
        title={selectedBook?.title || 'E-Book'}
        subtitle={selectedBook ? `${selectedBook.author} · ${selectedBook.pages} pages` : ''}
        icon={<BookOpenText className="w-5 h-5" />}
      >
        {selectedBook && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-light-on-surface dark:text-dark-on-surface leading-relaxed">
              {selectedBook.description}
            </p>
            <button
              type="button"
              onClick={() => {
                showToast(`Opened "${selectedBook.title}" in reader`);
                setSelectedBook(null);
              }}
              className="w-full py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Start Reading
            </button>
          </div>
        )}
      </ModalShell>
    </div>
  );
}
