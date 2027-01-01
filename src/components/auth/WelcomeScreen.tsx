import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Gamepad2,
  GraduationCap,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import { CAMPUS_IMAGES, SCHOOL_INFO } from '../../data/campusData';
import { SafeImage } from '../ui/SafeImage';
import { ModalShell } from '../ui/ModalShell';

export function WelcomeScreen() {
  const { setAuthStage } = useCampus();
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <main className="min-h-screen w-full bg-light-background dark:bg-dark-background relative overflow-hidden flex flex-col">
      {/* Decorative sunny pastel circles */}
      <div
        className="absolute -top-16 -left-16 w-48 h-48 lg:w-72 lg:h-72 rounded-full bg-light-primary-container dark:bg-dark-primary-container/50 opacity-75 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-12 -right-14 w-40 h-40 lg:w-64 lg:h-64 rounded-full bg-light-primary-container dark:bg-dark-primary-container/50 opacity-80 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -right-16 w-56 h-56 lg:w-80 lg:h-80 rounded-full bg-light-primary-container dark:bg-dark-primary-container/40 opacity-65 pointer-events-none"
        aria-hidden="true"
      />
      <Sparkles
        className="absolute top-20 right-8 w-5 h-5 text-warning opacity-80 pointer-events-none lg:hidden"
        aria-hidden="true"
      />
      <Star
        className="absolute top-36 left-5 w-4 h-4 text-light-primary dark:text-dark-primary opacity-75 pointer-events-none lg:hidden"
        fill="currentColor"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto flex-1 flex flex-col justify-between px-5 sm:px-8 py-7 lg:py-10 gap-6">
        {/* Top Brand Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border-2 border-light-primary-container dark:border-dark-primary-container shadow-sm flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-light-primary dark:text-dark-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
                {SCHOOL_INFO.platform}
              </span>
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                by {SCHOOL_INFO.vendor}
              </span>
            </div>
          </div>

          <span className="text-xs font-medium text-light-on-primary-container dark:text-dark-on-primary-container">
            Parents &amp; Kids
          </span>
        </header>

        {/* Hero Section: Responsive Split on Desktop, Vertical Stack on Mobile */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto py-2">
          {/* Illustration */}
          <div className="lg:col-span-6 flex items-center justify-center order-1 lg:order-2">
            <div className="relative flex items-center justify-center">
              <div className="w-52 h-52 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full border-[6px] border-light-surface dark:border-dark-surface shadow-lg overflow-hidden bg-light-primary-container dark:bg-dark-primary-container">
                <SafeImage
                  src={CAMPUS_IMAGES.welcomeIllustration}
                  alt="Smiling student with backpack walking toward school campus"
                  fallbackLabel="KG"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="absolute top-1 right-0 lg:top-4 lg:right-2 w-11 h-11 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-sm flex items-center justify-center"
                aria-hidden="true"
              >
                <Sun className="w-5 h-5 text-warning" fill="currentColor" />
              </div>
              <div
                className="absolute bottom-3 -left-2 lg:bottom-6 lg:left-0 w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-sm flex items-center justify-center"
                aria-hidden="true"
              >
                <Sparkles className="w-5 h-5 text-light-primary dark:text-dark-primary" />
              </div>
            </div>
          </div>

          {/* Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left gap-5 order-2 lg:order-1">
            <div className="flex flex-col gap-2.5 max-w-md">
              <h1 className="font-headline font-bold text-3xl sm:text-4xl lg:text-5xl text-light-primary dark:text-dark-primary tracking-tight text-balance">
                {SCHOOL_INFO.platform}
              </h1>
              <p className="font-semibold text-base sm:text-lg text-light-on-surface dark:text-dark-on-surface">
                Learn, play, and shine every school day
              </p>
              <p className="text-sm sm:text-base text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                Attendance, homework, bus live view, and Brain Gym in one cheerful place.
              </p>
            </div>

            {/* Feature highlights — clean unboxed separators on desktop, subtle chips matching design */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-sm">
                <ClipboardCheck className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                Attendance
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-sm">
                <BookOpen className="w-4 h-4 text-warning" aria-hidden="true" />
                Homework
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-sm">
                <Gamepad2 className="w-4 h-4 text-success" aria-hidden="true" />
                Brain Gym
              </span>
            </div>

            {/* CTA & Support */}
            <div className="w-full max-w-sm flex flex-col gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => setAuthStage('login')}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-headline font-semibold text-base shadow-md hover:opacity-95 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <span>Let’s Start</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="p-3.5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-sm flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-primary-container flex items-center justify-center shrink-0">
                    <Headphones className="w-4 h-4 text-light-on-primary-container dark:text-dark-on-primary-container" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col text-left min-w-0">
                    <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                      Need help signing in?
                    </span>
                    <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      Contact your school office
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setHelpOpen(true)}
                  className="text-xs font-semibold text-light-on-primary-container dark:text-dark-on-primary-container shrink-0 px-3.5 py-2 rounded-full bg-light-primary-container dark:bg-dark-primary-container hover:opacity-90 transition-opacity"
                >
                  Help
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet desktop footer */}
        <footer className="hidden lg:flex items-center justify-between text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant pt-4 border-t border-light-outline/70 dark:border-dark-outline">
          <span>{SCHOOL_INFO.name} · {SCHOOL_INFO.location}</span>
          <span>{SCHOOL_INFO.session} · Powered by {SCHOOL_INFO.vendor}</span>
        </footer>
      </div>

      {/* School Office Help Modal */}
      <ModalShell
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="School Office Support"
        subtitle={SCHOOL_INFO.name}
        icon={<Headphones className="w-5 h-5" />}
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            If your School ID or WhatsApp number is not registered yet, please reach out to our front office during working hours.
          </p>
          <div className="rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline divide-y divide-light-outline dark:divide-dark-outline">
            <a
              href={`tel:${SCHOOL_INFO.officePhone.replace(/\s+/g, '')}`}
              className="p-3.5 flex items-center gap-3 hover:bg-light-surface-variant/60 dark:hover:bg-dark-surface-variant/40 transition-colors"
            >
              <Phone className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">Phone</span>
                <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {SCHOOL_INFO.officePhone}
                </span>
              </div>
            </a>
            <a
              href={`mailto:${SCHOOL_INFO.officeEmail}`}
              className="p-3.5 flex items-center gap-3 hover:bg-light-surface-variant/60 dark:hover:bg-dark-surface-variant/40 transition-colors"
            >
              <Mail className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">Email</span>
                <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {SCHOOL_INFO.officeEmail}
                </span>
              </div>
            </a>
            <div className="p-3.5 flex items-center gap-3">
              <MapPin className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {SCHOOL_INFO.officeHours}
                </span>
                <span className="text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                  {SCHOOL_INFO.address}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setHelpOpen(false)}
            className="w-full py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Got it
          </button>
        </div>
      </ModalShell>
    </main>
  );
}
