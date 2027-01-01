import { useState } from 'react';
import {
  Check,
  ChevronRight,
  Download,
  Headphones,
  IdCard,
  LogOut,
  Mail,
  MapPin,
  Moon,
  Phone,
  Settings,
  Sun,
  Users,
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import { CAMPUS_IMAGES, SCHOOL_INFO } from '../../data/campusData';
import type { NotificationPrefs } from '../../types/campus';
import { SafeImage } from '../ui/SafeImage';
import { ModalShell } from '../ui/ModalShell';

export function ProfileDashboard() {
  const {
    activeStudent,
    students,
    selectChild,
    darkMode,
    setDarkMode,
    notifPrefs,
    setNotifPref,
    logout,
    showToast,
  } = useCampus();

  const [switchOpen, setSwitchOpen] = useState(false);
  const [idCardOpen, setIdCardOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  const handleDownloadId = () => {
    const text = [
      `${SCHOOL_INFO.name} — Digital Student ID`,
      `Name: ${activeStudent.name}`,
      `Class: ${activeStudent.className} – Section ${activeStudent.section} · Roll ${activeStudent.rollNo}`,
      `Admission No: ${activeStudent.admissionNo}`,
      `Date of Birth: ${activeStudent.dob}`,
      `Blood Group: ${activeStudent.bloodGroup}`,
      `Parent: ${activeStudent.parentName} (${activeStudent.parentPhone})`,
      `Emergency: ${activeStudent.emergencyPhone}`,
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeStudent.admissionNo}_ID_Card.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Student ID card downloaded');
  };

  const prefRows: { key: keyof NotificationPrefs; label: string; desc: string }[] = [
    { key: 'homeworkAlerts', label: 'Homework Alerts', desc: 'Daily tasks and submission reminders' },
    { key: 'busEtaAlerts', label: 'Bus ETA Alerts', desc: 'Arrival notice 10 min before pickup' },
    { key: 'feeReminders', label: 'Fee Reminders', desc: 'Upcoming due date notifications' },
    { key: 'circularUpdates', label: 'School Circulars', desc: 'Events, holidays, and timing updates' },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Page Header */}
      <header className="flex items-center justify-between gap-3">
        <h1 className="font-headline font-semibold text-2xl text-light-on-surface dark:text-dark-on-surface">
          Profile
        </h1>
        <button
          type="button"
          onClick={() => setSwitchOpen(true)}
          className="text-xs font-semibold text-light-on-primary-container dark:text-dark-on-primary-container bg-light-primary-container dark:bg-dark-primary-container px-3.5 py-2 rounded-full hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          Switch Child
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Identity Card */}
        <section
          aria-label="Student profile"
          className="lg:col-span-6 p-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-4"
        >
          <div className="flex items-center gap-4">
            <SafeImage
              src={activeStudent.avatarUrl}
              alt={activeStudent.name}
              fallbackLabel={activeStudent.name}
              className="w-16 h-16 rounded-full object-cover border border-light-outline dark:border-dark-outline shrink-0"
            />
            <div className="flex flex-col gap-0.5 min-w-0">
              <h2 className="font-headline font-semibold text-lg text-light-on-surface dark:text-dark-on-surface truncate">
                {activeStudent.name}
              </h2>
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {activeStudent.className} – Section {activeStudent.section} · Roll {activeStudent.rollNo}
              </p>
              <span className="font-mono text-xs font-medium text-light-on-primary-container dark:text-dark-primary tabular-nums">
                Adm: {activeStudent.admissionNo}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-light-outline dark:border-dark-outline">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Date of Birth
              </span>
              <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {activeStudent.dob}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Blood Group
              </span>
              <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                {activeStudent.bloodGroup}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIdCardOpen(true)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-light-surface dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-sm font-semibold hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors"
          >
            <IdCard className="w-4 h-4 text-light-on-primary-container dark:text-dark-primary" aria-hidden="true" />
            <span>Download Student ID Card</span>
          </button>
        </section>

        {/* Right Column: Parent, School, Account Menu */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {/* Parent & Contact Information */}
          <section
            aria-label="Parent and contact details"
            className="p-4 sm:p-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-3"
          >
            <h2 className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
              Parent &amp; Contact
            </h2>
            <div className="flex flex-col gap-2.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Parent Name
                </span>
                <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {activeStudent.parentName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Mobile
                </span>
                <span className="font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {activeStudent.parentPhone}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Emergency
                </span>
                <span className="font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {activeStudent.emergencyPhone}
                </span>
              </div>
            </div>
          </section>

          {/* School Information */}
          <section
            aria-label="School details"
            className="p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-center gap-3.5"
          >
            <SafeImage
              src={CAMPUS_IMAGES.schoolCrest}
              alt={SCHOOL_INFO.name}
              fallbackLabel="OP"
              className="w-11 h-11 rounded-lg object-cover border border-light-outline dark:border-dark-outline shrink-0"
            />
            <div className="flex flex-col gap-0.5 min-w-0">
              <h3 className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                {SCHOOL_INFO.name}
              </h3>
              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {SCHOOL_INFO.location} · {SCHOOL_INFO.session}
              </p>
            </div>
          </section>

          {/* Account Menu */}
          <section
            aria-label="Account options"
            className="rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline divide-y divide-light-outline dark:divide-dark-outline overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="w-full p-4 flex items-center justify-between hover:bg-light-background dark:hover:bg-dark-background transition-colors"
            >
              <span className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant" aria-hidden="true" />
                <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Settings &amp; Preferences
                </span>
              </span>
              <ChevronRight className="w-4 h-4 text-light-on-surface-variant" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setSupportOpen(true)}
              className="w-full p-4 flex items-center justify-between hover:bg-light-background dark:hover:bg-dark-background transition-colors"
            >
              <span className="flex items-center gap-3">
                <Headphones className="w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant" aria-hidden="true" />
                <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Help &amp; School Support
                </span>
              </span>
              <ChevronRight className="w-4 h-4 text-light-on-surface-variant" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={logout}
              className="w-full p-4 flex items-center justify-between text-error hover:bg-error/5 transition-colors"
            >
              <span className="flex items-center gap-3">
                <LogOut className="w-5 h-5" aria-hidden="true" />
                <span className="text-sm font-semibold">Logout</span>
              </span>
            </button>
          </section>
        </div>
      </div>

      {/* Switch Child Modal */}
      <ModalShell
        open={switchOpen}
        onClose={() => setSwitchOpen(false)}
        title="Switch Child"
        subtitle="Select active student profile"
        icon={<Users className="w-5 h-5" />}
      >
        <div className="flex flex-col gap-2.5">
          {students.map((stu) => {
            const active = stu.id === activeStudent.id;
            return (
              <button
                key={stu.id}
                type="button"
                onClick={() => {
                  selectChild(stu.id);
                  setSwitchOpen(false);
                }}
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors ${
                  active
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
                      {stu.shortClass} · Roll {stu.rollNo} · Adm {stu.admissionNo}
                    </span>
                  </div>
                </div>
                {active && (
                  <span className="w-6 h-6 rounded-full bg-light-primary dark:bg-dark-primary text-white dark:text-dark-on-primary flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </ModalShell>

      {/* Digital Student ID Card Modal */}
      <ModalShell
        open={idCardOpen}
        onClose={() => setIdCardOpen(false)}
        title="Digital Student ID"
        subtitle={activeStudent.admissionNo}
        icon={<IdCard className="w-5 h-5" />}
      >
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl overflow-hidden border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-background">
            <div className="bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary p-4 flex items-center gap-3">
              <SafeImage
                src={CAMPUS_IMAGES.schoolCrest}
                alt={SCHOOL_INFO.name}
                fallbackLabel="OP"
                className="w-10 h-10 rounded-full object-cover bg-white shrink-0"
              />
              <div>
                <div className="font-headline font-semibold text-sm">{SCHOOL_INFO.name}</div>
                <div className="text-xs opacity-90">{SCHOOL_INFO.session}</div>
              </div>
            </div>
            <div className="p-5 flex flex-col items-center text-center gap-3">
              <SafeImage
                src={activeStudent.avatarUrl}
                alt={activeStudent.name}
                fallbackLabel={activeStudent.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-light-primary dark:border-dark-primary"
              />
              <div>
                <h3 className="font-headline font-semibold text-lg text-light-on-surface dark:text-dark-on-surface">
                  {activeStudent.name}
                </h3>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {activeStudent.className} – Section {activeStudent.section} · Roll {activeStudent.rollNo}
                </p>
              </div>
              <div className="w-full grid grid-cols-2 gap-2 text-xs text-left pt-3 border-t border-light-outline dark:border-dark-outline">
                <div>
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Adm No.</span>
                  <div className="font-mono font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {activeStudent.admissionNo}
                  </div>
                </div>
                <div>
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Blood Group</span>
                  <div className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {activeStudent.bloodGroup}
                  </div>
                </div>
                <div>
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Parent</span>
                  <div className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {activeStudent.parentName}
                  </div>
                </div>
                <div>
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Emergency</span>
                  <div className="font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {activeStudent.emergencyPhone}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadId}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Save ID Card</span>
          </button>
        </div>
      </ModalShell>

      {/* Settings & Preferences Modal */}
      <ModalShell
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Settings & Preferences"
        subtitle="Appearance and notifications"
        icon={<Settings className="w-5 h-5" />}
      >
        <div className="flex flex-col gap-4">
          <div className="p-3.5 rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {darkMode ? (
                <Moon className="w-5 h-5 text-dark-primary" aria-hidden="true" />
              ) : (
                <Sun className="w-5 h-5 text-warning" aria-hidden="true" />
              )}
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Dark Mode
                </span>
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Switch between light and dark appearance
                </span>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={darkMode}
              onClick={() => setDarkMode(!darkMode)}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                darkMode ? 'bg-dark-primary justify-end' : 'bg-light-outline-variant justify-start'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
          </div>

          <div className="rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline divide-y divide-light-outline dark:divide-dark-outline">
            {prefRows.map((row) => {
              const enabled = notifPrefs[row.key];
              return (
                <div key={row.key} className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {row.label}
                    </span>
                    <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {row.desc}
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() => setNotifPref(row.key, !enabled)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                      enabled ? 'bg-light-primary dark:bg-dark-primary justify-end' : 'bg-light-outline-variant dark:bg-dark-outline-variant justify-start'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </ModalShell>

      {/* Help & School Support Modal */}
      <ModalShell
        open={supportOpen}
        onClose={() => setSupportOpen(false)}
        title="Help & School Support"
        subtitle={SCHOOL_INFO.name}
        icon={<Headphones className="w-5 h-5" />}
      >
        <div className="flex flex-col gap-3">
          <div className="rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline divide-y divide-light-outline dark:divide-dark-outline">
            <a
              href={`tel:${SCHOOL_INFO.officePhone.replace(/\s+/g, '')}`}
              className="p-3.5 flex items-center gap-3 hover:bg-light-surface-variant/50 transition-colors"
            >
              <Phone className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Front Office
                </div>
                <div className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {SCHOOL_INFO.officePhone}
                </div>
              </div>
            </a>
            <a
              href={`mailto:${SCHOOL_INFO.officeEmail}`}
              className="p-3.5 flex items-center gap-3 hover:bg-light-surface-variant/50 transition-colors"
            >
              <Mail className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Email Desk
                </div>
                <div className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {SCHOOL_INFO.officeEmail}
                </div>
              </div>
            </a>
            <div className="p-3.5 flex items-center gap-3">
              <MapPin className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {SCHOOL_INFO.officeHours}
                </div>
                <div className="text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                  {SCHOOL_INFO.address}
                </div>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSupportOpen(false)}
            className="w-full py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Done
          </button>
        </div>
      </ModalShell>
    </div>
  );
}
