import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  ClipboardCheck,
  Download,
  GraduationCap,
  User,
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import type { ExamTermKey } from '../../types/campus';
import { ModalShell } from '../ui/ModalShell';
import { SCHOOL_INFO } from '../../data/campusData';

const TERM_ORDER: ExamTermKey[] = ['first', 'mid', 'final'];

export function ResultsDashboard() {
  const { activeStudent, goBack, navigate, showToast } = useCampus();
  const [activeTerm, setActiveTerm] = useState<ExamTermKey>('mid');
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const currentExam = activeStudent.exams[activeTerm];

  const handleDownloadReport = () => {
    const rows = currentExam.subjects
      .map((s) => `${s.name}: ${s.marks === null ? 'Pending' : `${s.marks}/${s.max}`}`)
      .join('\n');
    const content = [
      `${SCHOOL_INFO.name} — ${currentExam.title}`,
      `${activeStudent.session}`,
      `Student: ${activeStudent.name} (${activeStudent.shortClass} · Roll ${activeStudent.rollNo})`,
      `Total Marks: ${currentExam.totalMarks}`,
      `Percentage: ${currentExam.percentage}`,
      `Overall Grade: ${currentExam.grade}`,
      '',
      'Subject-wise Performance:',
      rows,
      '',
      `Teacher Remarks: ${currentExam.remarks}`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeStudent.firstName}_${currentExam.key}_report.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`${currentExam.title} report card downloaded`);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Contextual Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={goBack}
            aria-label="Back to Academics"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant transition-colors shrink-0"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex flex-col min-w-0">
            <h1 className="font-headline font-semibold text-xl sm:text-2xl text-light-on-surface dark:text-dark-on-surface truncate">
              Exam Results
            </h1>
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Academic {activeStudent.session}
            </span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
          <GraduationCap className="w-5 h-5" aria-hidden="true" />
        </div>
      </header>

      {/* Student Summary Card */}
      <section
        aria-label="Student information"
        className="p-3.5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
            <User className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
              {activeStudent.name}
            </span>
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
              {activeStudent.className} · Section {activeStudent.section} · Roll No. {activeStudent.rollNo}
            </span>
          </div>
        </div>
        <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary shrink-0">
          Active
        </span>
      </section>

      {/* Page Tabs: Exam Results | Growth Report */}
      <div
        role="tablist"
        aria-label="Result sections"
        className="p-1 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline grid grid-cols-2 gap-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected="true"
          className="py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-xs font-semibold transition-colors"
        >
          Exam Results
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="false"
          onClick={() => navigate('growth')}
          className="py-2.5 rounded-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface text-xs font-semibold transition-colors"
        >
          Growth Report
        </button>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Examination Selector */}
        <section
          aria-label="Select examination"
          className="lg:col-span-5 flex flex-col gap-2.5"
        >
          <h2 className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
            Select Examination
          </h2>
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-2.5">
            {TERM_ORDER.map((termKey) => {
              const exam = activeStudent.exams[termKey];
              const isSelected = activeTerm === termKey;
              const Icon =
                termKey === 'first'
                  ? ClipboardCheck
                  : termKey === 'mid'
                  ? BookOpen
                  : Award;
              return (
                <button
                  key={termKey}
                  type="button"
                  onClick={() => setActiveTerm(termKey)}
                  aria-pressed={isSelected}
                  className={`p-3 rounded-xl bg-light-surface dark:bg-dark-surface text-left flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 transition-colors ${
                    isSelected
                      ? 'border-2 border-light-primary dark:border-dark-primary shadow-sm'
                      : 'border border-light-outline dark:border-dark-outline hover:border-light-primary'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-3">
                    <Icon
                      className={`w-5 h-5 shrink-0 ${
                        exam.status === 'Published'
                          ? 'text-light-primary dark:text-dark-primary'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface">
                        {exam.label}
                      </span>
                      <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {exam.status === 'Published' ? 'View result' : 'Not available'}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`self-start lg:self-center text-xs font-semibold whitespace-nowrap ${
                      exam.status === 'Published'
                        ? 'text-light-on-primary-container dark:text-dark-primary'
                        : 'text-warning'
                    }`}
                  >
                    {exam.status}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Result Details Card */}
        <section
          aria-label="Examination result details"
          className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
              {currentExam.title}
            </h2>
            <span
              className={`text-xs font-semibold shrink-0 ${
                currentExam.status === 'Published'
                  ? 'text-light-on-primary-container dark:text-dark-primary'
                  : 'text-warning'
              }`}
            >
              {currentExam.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-light-primary-container dark:bg-dark-primary-container flex flex-col gap-1">
              <span className="text-xs text-light-on-primary-container dark:text-dark-on-primary-container">
                Total Marks
              </span>
              <span className="font-headline font-semibold text-xl text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {currentExam.totalMarks}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-light-primary-container dark:bg-dark-primary-container flex flex-col gap-1">
              <span className="text-xs text-light-on-primary-container dark:text-dark-on-primary-container">
                Percentage
              </span>
              <span className="font-headline font-semibold text-xl text-light-on-primary-container dark:text-dark-on-primary-container tabular-nums">
                {currentExam.percentage}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between py-2.5 border-y border-light-outline dark:border-dark-outline">
            <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
              Overall Grade
            </span>
            <span className="font-headline font-semibold text-base text-light-on-primary-container dark:text-dark-primary">
              {currentExam.grade}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
              Subject-wise Performance
            </h3>
            <div className="flex flex-col divide-y divide-light-outline dark:divide-dark-outline">
              {currentExam.subjects.map((sub) => (
                <div key={sub.name} className="flex items-center justify-between py-2.5 gap-3">
                  <div className="flex flex-col gap-1 flex-1 min-w-0">
                    <span className="text-sm text-light-on-surface dark:text-dark-on-surface">
                      {sub.name}
                    </span>
                    {sub.marks !== null && (
                      <div className="w-full max-w-[200px] h-1.5 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant overflow-hidden">
                        <div
                          className="h-full rounded-full bg-light-primary dark:bg-dark-primary"
                          style={{ width: `${(sub.marks / sub.max) * 100}%` }}
                        />
                      </div>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums shrink-0">
                    {sub.marks === null ? 'Pending' : `${sub.marks}/${sub.max}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
            {currentExam.remarks}
          </p>

          <button
            type="button"
            disabled={currentExam.status !== 'Published'}
            onClick={() => setReportModalOpen(true)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 disabled:opacity-45 transition-opacity"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Report Card</span>
          </button>
        </section>
      </div>

      {/* Report Card Preview Modal */}
      <ModalShell
        open={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        title={`${currentExam.title}`}
        subtitle={`${activeStudent.name} · ${activeStudent.shortClass}`}
        icon={<Award className="w-5 h-5" />}
      >
        <div className="flex flex-col gap-4">
          <div className="p-4 rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline flex flex-col gap-3">
            <div className="text-center pb-2 border-b border-light-outline dark:border-dark-outline">
              <div className="font-headline font-semibold text-sm text-light-on-surface dark:text-dark-on-surface">
                {SCHOOL_INFO.name}
              </div>
              <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {currentExam.title} · {activeStudent.session}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-lg bg-light-surface dark:bg-dark-surface">
                <div className="font-headline font-semibold text-sm tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {currentExam.totalMarks}
                </div>
                <div className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Marks
                </div>
              </div>
              <div className="p-2 rounded-lg bg-light-surface dark:bg-dark-surface">
                <div className="font-headline font-semibold text-sm tabular-nums text-light-primary dark:text-dark-primary">
                  {currentExam.percentage}
                </div>
                <div className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Score
                </div>
              </div>
              <div className="p-2 rounded-lg bg-light-surface dark:bg-dark-surface">
                <div className="font-headline font-semibold text-sm text-light-on-surface dark:text-dark-on-surface">
                  {currentExam.grade}
                </div>
                <div className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Grade
                </div>
              </div>
            </div>

            <div className="divide-y divide-light-outline dark:divide-dark-outline text-xs">
              {currentExam.subjects.map((s) => (
                <div key={s.name} className="py-1.5 flex items-center justify-between">
                  <span className="text-light-on-surface dark:text-dark-on-surface">{s.name}</span>
                  <span className="font-semibold tabular-nums text-light-on-surface dark:text-dark-on-surface">
                    {s.marks === null ? 'Pending' : `${s.marks}/${s.max}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadReport}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Save Copy</span>
          </button>
        </div>
      </ModalShell>
    </div>
  );
}
